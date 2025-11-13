import { Text, View, StyleSheet, ScrollView, FlatList } from "react-native";
import { Link } from "expo-router";
import { useAuth } from "@/lib/AuthProvider";
import { Button, TextInput } from "react-native-paper";
import { useState } from "react";

export default function Index() {

  const { signOut } = useAuth()
  const [username, setUsername] = useState<string>("")
  console.log(typeof username)
  // const username = ["ritesh", "vivek", "ankit", "annu"]

  return (

    <Button onPress={() => alert("You clicked on button")} >Click Me</Button>

    // <FlatList
    //   data={username}
    //   keyExtractor={(item) => item}
    //   // horizontal={true}
    //   // numColumns={2}
    //   renderItem={({ item }) => (
    //     <View style={{padding: 15}}>
    //       <Text>{item}</Text>
    //     </View>
    //   )}
    // />

    // <TextInput 
    //   keyboardType="default"
    //   placeholder="Enter your username"
    //   onChangeText={setUsername}
    //   value={username}
    //   returnKeyType="next"
    //   autoCapitalize="characters"
    //   secureTextEntry
    //   multiline
    //   textContentType="emailAddress"
    //   inputMode="search"
    //   style={{
    //     borderWidth: 1, 
    //     borderColor: "black", 
    //     borderRadius: 10,
    //     textAlignVertical: "top"
    //   }}
    // />

    // <Text>
    //   hello world
    // </Text>
    // <View>
    //   style={{
    //     flex: 1,
    //     // justifyContent: "center",
    //     alignItems: "center",
    //   }}
    // >
    //   <Text>Hello world</Text>
    //   <Link
    //     href={"/login"}
    //     style={styles.LinkStyle}
    //   >Login page</Link>
    //   <Button
    //     mode="text"
    //     icon={"logout"}
    //     onPress={signOut}
    //   >
    //     Sign Out
    //   </Button>
    //   <View style={{
    //     height: 200,
    //     // flex: 1
    //   }}>
    //     <ScrollView
    //       style={{
    //         // flex: 1,
    //         // padding: 10,
    //         borderWidth: 1
    //       }}
    //       contentContainerStyle={{
    //         padding: 10
    //       }}
    //     >
    //       <Text>Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugit, corporis sapiente earum non in quaerat soluta. Laborum omnis repellat molestiae iure ab, at eaque cupiditate, quis veniam voluptatibus animi rem.</Text>
    //       <Text>Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugit, corporis sapiente earum non in quaerat soluta. Laborum omnis repellat molestiae iure ab, at eaque cupiditate, quis veniam voluptatibus animi rem.</Text>
    //       <Text>Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugit, corporis sapiente earum non in quaerat soluta. Laborum omnis repellat molestiae iure ab, at eaque cupiditate, quis veniam voluptatibus animi rem.</Text>
    //       <Text>Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugit, corporis sapiente earum non in quaerat soluta. Laborum omnis repellat molestiae iure ab, at eaque cupiditate, quis veniam voluptatibus animi rem.</Text>
    //       <Text>Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugit, corporis sapiente earum non in quaerat soluta. Laborum omnis repellat molestiae iure ab, at eaque cupiditate, quis veniam voluptatibus animi rem.</Text>
    //     </ScrollView>
    //   </View>
    // </View>
  );
}

const styles = StyleSheet.create({
  LinkStyle: {
    width: 200,
    height: 25,
    borderRadius: 8,
    textAlign: "center",
    backgroundColor: "skyblue"
  },
  scrollView: {
    flex: 1,
    gap: 10,
    padding: 10,
    borderWidth: 2,
    borderColor: "black",
    height: 30
  },
  text: {
  }
})
