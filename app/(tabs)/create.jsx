import { Label } from '@react-navigation/elements'
import axios from 'axios'
import * as FileSystem from 'expo-file-system'
import { Image } from 'expo-image'
import * as ImagePicker from 'expo-image-picker'
import { useState } from 'react'
import { Alert, KeyboardAvoidingView, Linking, Platform, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native'
import SafeScreen from '../../components/SafeScreen'
import { API_URL } from '../../utils/api.js'

const create = () => {
  const [bannerImage, setBannerImage] = useState(null);
  const [appImage, setAppImage] = useState(null);
  const [bannerImageBase64, setBannerImageBase64] = useState(null)
  const [appImageBase64, setAppImageBase64] = useState(null)

  const [loading, setLoading] = useState(false);


  //Other States for form fields can be added here
  const [name, setName] = useState("");
  const [slogan, setSlogan] = useState("");
  const [ageRestriction, setAgeRestriction] = useState("");
  const [description, setDescription] = useState("");
  const [version, setVersion] = useState("");
  const [developer, setDeveloper] = useState("");
  const [size, setSize] = useState("");
  const [rating, setRating] = useState("");
  const [language, setLanguage] = useState("");
  
  // Function to pick banner image

   const pickBannerImage = async () => {
        try {
            if (Platform.OS !== "web") {
                const { status } = await ImagePicker.getMediaLibraryPermissionsAsync()
                
                if (status !== "granted") {
                    const { status: newStatus } = await ImagePicker.requestMediaLibraryPermissionsAsync()
                    
                    if (newStatus !== "granted") {
                        Alert.alert(
                            "Permission Required", 
                            "We need access to your photos to add an event image. Please enable this in your device settings.",
                            [
                                { text: "Cancel", style: "cancel" },
                                { 
                                    text: "Open Settings", 
                                    onPress: () => {
                                        if (Platform.OS === 'ios') {
                                            Linking.openSettings()
                                        } else {
                                            Alert.alert(
                                                "Permission Denied",
                                                "Please go to Settings > Apps > [Your App Name] > Permissions and grant access to storage."
                                            )
                                        }
                                    }
                                }
                            ]
                        )
                        return
                    }
                }
            }

            const result = await ImagePicker.launchImageLibraryAsync({
                mediaTypes: "images",
                allowsEditing: true,
                quality: 0.7, // Slightly higher quality
                base64: true,
            })

            if (!result.canceled && result.assets && result.assets[0]) {
                const asset = result.assets[0]
                setBannerImage(asset.uri)
                
                if (asset.base64) {
                    setBannerImageBase64(asset.base64)
                } else {
                    const base64 = await FileSystem.readAsStringAsync(asset.uri, {
                        encoding: FileSystem.EncodingType.Base64,
                    })
                    setBannerImageBase64(base64)
                }
            }
        } catch (error) {
            console.log("Error picking banner image:", error)
            Alert.alert("Error", "Problem selecting image. Please try again.")
        }
    }

   const pickAppImage = async () => {
        try {
            if (Platform.OS !== "web") {
                const { status } = await ImagePicker.getMediaLibraryPermissionsAsync()
                
                if (status !== "granted") {
                    const { status: newStatus } = await ImagePicker.requestMediaLibraryPermissionsAsync()
                    
                    if (newStatus !== "granted") {
                        Alert.alert(
                            "Permission Required", 
                            "We need access to your photos to add an event image. Please enable this in your device settings.",
                            [
                                { text: "Cancel", style: "cancel" },
                                { 
                                    text: "Open Settings", 
                                    onPress: () => {
                                        if (Platform.OS === 'ios') {
                                            Linking.openSettings()
                                        } else {
                                            Alert.alert(
                                                "Permission Denied",
                                                "Please go to Settings > Apps > [Your App Name] > Permissions and grant access to storage."
                                            )
                                        }
                                    }
                                }
                            ]
                        )
                        return
                    }
                }
            }

            const result = await ImagePicker.launchImageLibraryAsync({
                mediaTypes: "images",
                allowsEditing: true,
                quality: 0.7, // Slightly higher quality
                base64: true,
            })

            if (!result.canceled && result.assets && result.assets[0]) {
                const asset = result.assets[0]
                setAppImage(asset.uri)
                
                if (asset.base64) {
                    setAppImageBase64(asset.base64)
                } else {
                    const base64 = await FileSystem.readAsStringAsync(asset.uri, {
                        encoding: FileSystem.EncodingType.Base64,
                    })
                    setAppImageBase64(base64)
                }
            }
        } catch (error) {
            console.log("Error picking app image:", error)
            Alert.alert("Error", "Problem selecting image. Please try again.")
        }
    }

    //Form validation function
    const validateForm = () => {
        if (!name.trim()) {
            Alert.alert("Validation Error", "App Name is required.");
            return false;
        }
        if (!slogan.trim()) {
            Alert.alert("Validation Error", "Slogan is required.");
            return false;
        }
        if (!ageRestriction.trim()) {
            Alert.alert("Validation Error", "Age Restriction is required.");
            return false;
        }
        if (!description.trim()) {
            Alert.alert("Validation Error", "Description is required.");
            return false;
        }
        if (!version.trim()) {
            Alert.alert("Validation Error", "Version is required.");
            return false;
        }
        if (!developer.trim()) {
            Alert.alert("Validation Error", "Developer is required.");
            return false;
        }
        if (!size.trim()) {
            Alert.alert("Validation Error", "Size is required.");
            return false;
        }
        if (!rating.trim()) {
            Alert.alert("Validation Error", "Rating is required.");
            return false;
        }
        if (!language.trim()) {
            Alert.alert("Validation Error", "Language is required.");
            return false;
        }
        if (!bannerImageBase64) {
            Alert.alert("Validation Error", "Banner Image is required.");
            return false;
        }
        if (!appImageBase64) {
            Alert.alert("Validation Error", "App Icon is required.");
            return false;
        }
        return true;
    };


    //Form submission handler
  const handleSubmit = async () => {
  if (!validateForm()) return;

  setLoading(true);

  try {
    const getMimeFromUri = (uri) => {
      if (!uri) return "image/jpeg";
      const ext = uri.split(".").pop().toLowerCase();
      return {
        png: "image/png",
        jpg: "image/jpeg",
        jpeg: "image/jpeg",
        webp: "image/webp",
        gif: "image/gif",
      }[ext] || "image/jpeg";
    };

    const bannerMime = getMimeFromUri(bannerImage);
    const appMime = getMimeFromUri(appImage);

    const bannerDataUrl = `data:${bannerMime};base64,${bannerImageBase64}`;
    const appDataUrl = `data:${appMime};base64,${appImageBase64}`;

    console.log("Creating new app:", {
      name,
      slogan,
      ageRestriction,
      description,
      version,
      developer,
      size,
      rating,
      language,
      appBanner: `${bannerDataUrl.slice(0, 60)}...`,
      appImage: `${appDataUrl.slice(0, 60)}...`,
    });

    const response = await axios.post(`${API_URL}/api/apps`, {
      name: name.trim(),
      slogan: slogan.trim(),
      ageRestriction: ageRestriction.trim(),
      description: description.trim(),
      version: version.trim(),
      developer: developer.trim(),
      size: size.trim(),
      rating: rating.trim(),
      language: language.trim(),
      appBanner: bannerDataUrl,
      appImage: appDataUrl,
    });

    Alert.alert("Success", "Your new app has been created successfully.");

    // Reset form
    setName("");
    setSlogan("");
    setAgeRestriction("");
    setDescription("");
    setVersion("");
    setDeveloper("");
    setSize("");
    setRating("");
    setLanguage("");
    setBannerImage(null);
    setAppImage(null);
    setBannerImageBase64(null);
    setAppImageBase64(null);

    } catch (error) {
        console.error("handleSubmit error:", error?.response?.status, error?.response?.data, error?.message);

        // Build a user-friendly error message
        let errorMessage = "Something went wrong. Please try again.";

        if (error?.response) {
            // Server returned a response
            const serverMsg = error.response.data?.message;
            const status = error.response.status;

            if (status === 413) {
                errorMessage = "Image is too large. Please try a smaller image.";
            } else if (status === 500) {
                const bannerLen = bannerImageBase64 ? bannerImageBase64.length : 0;
                const appLen = appImageBase64 ? appImageBase64.length : 0;
                const combined = bannerLen + appLen;
                if (combined > 1000000) {
                    errorMessage = "Image may be too large. Please try a smaller image.";
                } else {
                    errorMessage = serverMsg || `Server error: ${status}`;
                }
            } else {
                errorMessage = serverMsg || `Server error: ${status}`;
            }
        } else if (error?.request) {
            // Request made but no response
            errorMessage = "No response from server. Please check your connection.";
        } else if (error?.message) {
            // Something happened setting up the request
            errorMessage = error.message;
        }

        Alert.alert("Error", errorMessage);
    } finally {
        setLoading(false);
    }
};


  return (
    
      <SafeScreen>
        
          <ScrollView style={{padding:16, flex:1, backgroundColor:"white"}}>
            <KeyboardAvoidingView style={{flex:1}} behavior={Platform.OS==="ios"?"padding":"height"}>
         
             {/* Header Section */}
             <View>
                <Text style={{fontSize:30, fontWeight:"bold"}}>Create Your App</Text>
             </View>

              {/* Main Section */}
             <View style={{display:"flex",flexDirection:"column", marginTop:20}}>


               {/* Add Banner Section */}
              <TouchableOpacity onPress={pickBannerImage} style={{height:150, borderWidth:2, borderColor:"gray", borderStyle:"dashed", borderRadius:10, display:"flex", justifyContent:"center", alignItems:"center"}}>
                
                {bannerImage? (
                  <Image source={{uri:bannerImage}} style={{height:150, width:"100%", borderRadius:10, position:"absolute"}}/>
                ): <Text>Add Banner</Text>}
              </TouchableOpacity>

                
                {/* App Icon and Name Section */}
               <View style={{display:"flex", flexDirection:"row", justifyContent:"space-between", alignItems:"center"}}>

               {/* Add Icon Section */}
              <TouchableOpacity onPress={pickAppImage} style={{height:100, width:100, marginTop:20, borderWidth:2, borderColor:"gray", borderStyle:"dashed", borderRadius:10, display:"flex", justifyContent:"center", alignItems:"center"}}>
                
                {appImage? (
                  <Image source={{uri:appImage}} style={{height:100, width:100, borderRadius:10, position:"absolute"}}/>
                ):(
                 <Text>Add App Icon</Text>
                )}
              </TouchableOpacity>
              

                {/* App Name */}
                <View style={{marginTop:20, display:"flex", width:"60%"}}>
                                <Label style={{alignSelf:"flex-start"}}>App Name</Label>
                                <TextInput
                                    value={name}
                                    onChangeText={setName}
                                    placeholder="Enter app name"
                                    style={{borderRadius:10, borderWidth:1, borderColor:"#dddedfff", paddingBottom:10, height:40, backgroundColor:"#e8f5fdff"}}
                                />
                </View>
                </View>

                  {/* Slogan */}
                <View style={{marginTop:20, }}>
                                <Label style={{alignSelf:"flex-start"}}>Slogan</Label>
                                <TextInput
                                    value={slogan}
                                    onChangeText={setSlogan}
                                    placeholder="Enter slogan"
                                    style={{borderRadius:10, borderWidth:1, borderColor:"#dddedfff", paddingBottom:10, height:40, backgroundColor:"#e8f5fdff"}}
                                />
                </View>

                  {/* Age Restriction */}
                <View style={{marginTop:20, }}>
                                <Label style={{alignSelf:"flex-start"}}>Age Restriction</Label>
                                <TextInput
                                    value={ageRestriction}
                                    onChangeText={setAgeRestriction}
                                    placeholder="e.g. 4+"
                                    style={{borderRadius:10, borderWidth:1, borderColor:"#dddedfff", paddingBottom:10, height:40, backgroundColor:"#e8f5fdff"}}
                                />
                </View>

                  {/* Description */}
                <View style={{marginTop:20, }}>
                                <Label style={{alignSelf:"flex-start"}}>Description</Label>
                                <TextInput
                                    value={description}
                                    onChangeText={setDescription}
                                    placeholder="Short description"
                                    multiline
                                    numberOfLines={3}
                                    style={{borderRadius:10, borderWidth:1, borderColor:"#dddedfff", padding:10, minHeight:80, backgroundColor:"#e8f5fdff"}}
                                />
                </View>

                  {/* Version */}
                <View style={{marginTop:20, }}>
                                <Label style={{alignSelf:"flex-start"}}>Version</Label>
                                <TextInput
                                    value={version}
                                    onChangeText={setVersion}
                                    placeholder="e.g. 1.0.0"
                                    style={{borderRadius:10, borderWidth:1, borderColor:"#dddedfff", paddingBottom:10, height:40, backgroundColor:"#e8f5fdff"}}
                                />
                </View>

                 {/* Developer */}
                <View style={{marginTop:20, }}>
                                <Label style={{alignSelf:"flex-start"}}>Developer</Label>
                                <TextInput
                                    value={developer}
                                    onChangeText={setDeveloper}
                                    placeholder="Developer name"
                                    style={{borderRadius:10, borderWidth:1, borderColor:"#dddedfff", paddingBottom:10, height:40, backgroundColor:"#e8f5fdff"}}
                                />
                </View>

                 {/* Size */}
                <View style={{marginTop:20, }}>
                                <Label style={{alignSelf:"flex-start"}}>Size</Label>
                                <TextInput
                                    value={size}
                                    onChangeText={setSize}
                                    placeholder="e.g. 120 MB"
                                    style={{borderRadius:10, borderWidth:1, borderColor:"#dddedfff", paddingBottom:10, height:40, backgroundColor:"#e8f5fdff"}}
                                />
                </View>

                 {/* Rating */}
                <View style={{marginTop:20, }}>
                                <Label style={{alignSelf:"flex-start"}}>Rating</Label>
                                <TextInput
                                    value={rating}
                                    onChangeText={setRating}
                                    placeholder="e.g. 4.5"
                                    keyboardType="numeric"
                                    style={{borderRadius:10, borderWidth:1, borderColor:"#dddedfff", paddingBottom:10, height:40, backgroundColor:"#e8f5fdff"}}
                                />
                </View>

                 {/* Language */}
                <View style={{marginTop:20, }}>
                                <Label style={{alignSelf:"flex-start"}}>Language</Label>
                                <TextInput
                                    value={language}
                                    onChangeText={setLanguage}
                                    placeholder="e.g. English"
                                    style={{borderRadius:10, borderWidth:1, borderColor:"#dddedfff", paddingBottom:10, height:40, backgroundColor:"#e8f5fdff"}}
                                />
                </View>






                {/* Submit Button */}
                                <TouchableOpacity
                                    onPress={handleSubmit}
                                    disabled={loading}
                                    style={{backgroundColor:"#007AFF", padding:15, borderRadius:10, marginTop:30, display:"flex", justifyContent:"center", alignItems:"center", opacity: loading ? 0.7 : 1}}
                                >
                                    <Text style={{color:"white", fontWeight:"bold"}}>{loading ? 'Creating...' : 'Create App'}</Text>
                                </TouchableOpacity>
             </View>
            </KeyboardAvoidingView>
          </ScrollView>
      </SafeScreen>
   
  )
}

export default create