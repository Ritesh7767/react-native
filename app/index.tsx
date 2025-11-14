import { Text, Image, View, Button, Switch, StyleSheet, ScrollView, FlatList, SectionList, Alert, NativeEventEmitter, ImageBackground, KeyboardAvoidingView, Platform, Touchable, TouchableWithoutFeedback, Keyboard, Modal, Pressable, Animated, RefreshControl } from "react-native";
import { Link } from "expo-router";
import { useAuth } from "@/lib/AuthProvider";
import { ActivityIndicator, TextInput } from "react-native-paper";
import { useCallback, useRef, useState } from "react";

const style = StyleSheet.create({
  scrollView: {
    borderWidth: 1,
    borderColor: 'black'
  },
  contentContainerStyle: {
    // flex: 2,
    justifyContent: 'center',
    alignItems: 'center'
  },
  container: {
    flex: 1,
    // justifyContent: "flex-end",
    // alignItems: "center"
  },
  imageBackground: {
    flex: 1
  },
  pressedCSS: {
    backgroundColor: "black",
    color: "white",
    fontWeight: "bold"
  }
})

export default function Index() {

  // const [modelVisible, setModelVisible] = useState(false)
  // const [text, setText] = useState("")

  // const onPress = () => console.log("On Press")
  // const onPressIn = () => {
  //   console.log("On Press In")
  // }
  // const onPressOut = () => console.log("On Out")
  // const onPressLong = () => console.log("On Long Press")

  const [refreshing, setRefreshing] = useState(false)
  const scrollElement = useRef<ScrollView>(null)

  const onRefresh = useCallback(() => {
    setRefreshing(true)
    setTimeout(() => setRefreshing(false), 3000)
  }, [])

  const scrollToTop = () => {
    if (scrollElement.current) {
      scrollElement.current.scrollTo({
        x: 0,
        y: 300,
        animated: true
      })
    }
  }
  const scrollToBottom = () => {
      if (scrollElement.current) {
        scrollElement.current.scrollToEnd()
      }
    }

  const [isEnabled, setIsEnabled] = useState(false)

  return (
    <>

      <Switch
        disabled
        value={isEnabled}
        onValueChange={(value: boolean) => setIsEnabled(value)}
      />

{/*     
      <Button
        title="Go to bottom"
        onPress={() => scrollToBottom()}
      /> */}
      <ScrollView
        ref={scrollElement}
        style={{
          flex: 1
        }}
        onScroll={() => console.log("scrolling")}
        onScrollBeginDrag={() => console.log("Scroll Begin")}
        onScrollEndDrag={() => console.log("Scroll ended")}
        decelerationRate={"normal"}
        scrollsToTop={true}
        bounces={true}
        // horizontal={true}
        indicatorStyle="black"
        keyboardDismissMode="on-drag"
        maximumZoomScale={2}
        snapToInterval={300}
        snapToAlignment="start"
      >
        {
          new Array(100).fill(-1).map((_, i) => (
            <Image
              key={i.toString()}
              source={{uri: "https://reactnative.dev/docs/assets/p_cat2.png"}}
              alt="Cat Image"
              width={200}
              height={200}
            />
          ))
        }
        <Pressable onPress={scrollToTop}><Text>Go to top</Text></Pressable>
      </ScrollView>
      
      {/* <ScrollView
        refreshControl={
          <RefreshControl 
            title="this is title"
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={["purple"]} 
          />
        }
      >
        <Text>Pull down to see refresh control</Text>
      </ScrollView> */}

      {/* <Pressable
        style={({pressed}) => [
          {
            borderColor: "black",
            borderWidth: 1,
            padding: 10,
            width: 100,
            borderRadius: 8,
            backgroundColor: pressed ? "black": "white",
            color: pressed ? "white": "black",
            transitionProperty: "all",
            transitionDuration: "1000",
          }
        ]}
        hitSlop={200}
        pressRetentionOffset={{top: 100, bottom: 100, left: 100, right: 100}}
        onPress={onPress}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        onLongPress={onPressLong}
      >
        {({pressed}) => {

          return (
            <Animated.View
              style={{
                // transform: [{scale}],
              }}
            >
              <Text style={{color: pressed ? "white": "black"}}>Click me</Text> 
            </Animated.View>
          )
        } 
        }

      </Pressable> */}

      {/* <Modal
        // statusBarTranslucent={true}
        allowSwipeDismissal={true}
        onRequestClose={() => setModelVisible(false)}
        animationType="slide"
        visible={modelVisible}
        // transparent={true}
        backdropColor={"gray"}
        onDismiss={() => setText("Model Dismissed")}
      >
        <Pressable
          onPress={() => setModelVisible(false)}
        >
          <Text>Click me</Text>
        </Pressable>
      </Modal> */}

      {/* <Pressable
        onPress={() => setModelVisible(true)}
      >
        <Text
          style={{
            fontWeight: "bold",
            fontSize: 50
          }}
        >
          View model
        </Text>
      </Pressable> */}

          {/* <Text>{text}</Text> */}
      {/* <KeyboardAvoidingView
        style={style.container}
        behavior={Platform.OS == "ios" ? "padding": "height"}
        keyboardVerticalOffset={90}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <ScrollView
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={{
              flex: 1,
              padding: 20,
              justifyContent: "flex-end"
            }}
          >
            <Text>Enter your username</Text>
            <TextInput
              placeholder="Enter your username"
              />
            <TextInput
              placeholder="Enter your username"
              />
            <TextInput
              placeholder="Enter your username"
              />
          </ScrollView>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView> */}


      {/* <ImageBackground
        style={style.imageBackground}
        resizeMethod="scale"
        source={{uri: "https://c8.alamy.com/comp/B123FA/winter-scene-trees-covered-with-snow-B123FA.jpg"}}
        resizeMode="cover"
        // src="https://c8.alamy.com/comp/B123FA/winter-scene-trees-covered-with-snow-B123FA.jpg"
      >
        <Image 
          // onError={{nativeEvent: {error}}}
          fadeDuration={3000}
          // blurRadius={1}
          source={{uri: "https://reactnative.dev/docs/assets/p_cat2.png"}} 
          width={200}
          height={200}
          />
      </ImageBackground> */}
{/* 

      <View>
        <ActivityIndicator size={"large"} color="purple" animating={true} hidesWhenStopped={true} />
        <ActivityIndicator size={40} color="red" animating={true}  /> 
      </View>

      <Button
        title="Click me"
        color="#skyblue"
        disabled
        onPress={() => Alert.prompt("Button Clicked")}
        accessibilityLabel="this is accessibility attribute"
      /> */}

      {/* <SectionList
        sections={users}
        renderItem={({item}) => <Text>{item}</Text>}
        renderSectionHeader={({section}) => <Text>{section.title}</Text>}
        keyExtractor={item => item}
      /> */}

      {/* <FlatList 
        contentContainerStyle={style.flatList}
        data={users}
        renderItem={({item}) => <Text>{item}</Text>}
        keyExtractor={(user) => user}
      /> */}
    </>


    // // <ScrollView
    // //   style={style.scrollView}
    // //   contentContainerStyle={style.contentContainerStyle}
    // // >
    //   {/* <TextInput  
    //     placeholder="Enter your email"
    //     defaultValue={email}
    //     onChangeText={setEmail}
    //   /> */}

    //   {/* {
    //     new Array(10).fill(-1).map((_, i) => {
    //       return (
            
    //       )
    //     })
    //   } */}
    // </ScrollView>

    // <ScrollView>
    //   <Text>Some Text</Text>
    //   <View>
    //     <Text>Some more text</Text>
        
    //   </View>

    //   <TextInput
    //     defaultValue="You can type in me"
    //     placeholder=""
    //     style={{
    //       borderColor: "black",
    //       borderRadius: 5
    //     }}
    //   />
    // </ScrollView>


    // <Button onPress={() => alert("You clicked on button")} >Click Me</Button>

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

// const styles = StyleSheet.create({
//   LinkStyle: {
//     width: 200,
//     height: 25,
//     borderRadius: 8,
//     textAlign: "center",
//     backgroundColor: "skyblue"
//   },
//   scrollView: {
//     flex: 1,
//     gap: 10,
//     padding: 10,
//     borderWidth: 2,
//     borderColor: "black",
//     height: 30
//   },
//   text: {
//   }
// })
