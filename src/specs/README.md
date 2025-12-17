# How to Generate a Turbo Module in React Native

There are multiple ways to create a Turbo Module in React Native. Two of the common approaches are:

## 1. **Write Platform-Specific Native Modules**

You can implement the module natively for each platform:

- **Java/Kotlin** for Android
- **Objective-C/Swift** for iOS

This approach is useful when the logic is highly platform-specific.

## 2. **Write a Cross-Platform C++ Turbo Module**

You can write shared business logic in **C++**, and expose it to both iOS and Android.  
Only light wrapper code is required per platform.

Create a shared folder on the very top level and then create NativeSampleModule.h in there and NativeSampleModule.cpp

To make sure that the Android app can effectively build the C++ Turbo Native Module, we need to:

Create a CMakeLists.txt to access our C++ code.
Modify build.gradle to point to the newly created CMakeLists.txt file.
Create an OnLoad.cpp file in our Android app to register the new Turbo Native Module.

Create a new folder SampleApp/android/app/src/main/jni. The jni folder is where the C++ side of Android lives.
Create a CMakeLists.txt file and add this context:

then
Open the SampleApp/android/app/build.gradle file. and add
externalNativeBuild {
cmake {
path "src/main/jni/CMakeLists.txt"
}
}

This block tells the Gradle file where to look for the CMake file. The path is relative to the folder where the build.gradle file lives, so we need to add the path to the CMakeLists.txt files in the jni folder

The final step is to register the new C++ Turbo Native Module in the runtime, so that when JS requires the C++ Turbo Native Module, the app knows where to find it and can return it.

From the folder SampleApp/android/app/src/main/jni, run the following command:
curl -O https://raw.githubusercontent.com/facebook/react-native/v0.82.0/packages/react-native/ReactAndroid/cmake-utils/default-app-setup/OnLoad.cpp

Then, modify the OnLoad.cpp file based on the react native docs https://reactnative.dev/docs/the-new-architecture/pure-cxx-modules:

---

## 💡 Required Step for Both Approaches: Create a _Spec_ File

Before writing any native code, you must create a **TypeScript spec file**.  
This file defines the TypeScript interface for Codegen.

### ⚠️ Important

The file name **must start with `Native`** (example: `NativeLocalStorage.ts`).

If the name does **not** start with `Native`, **Codegen will skip it**, and no Turbo Module files will be generated.

---

## 🛠️ Running Codegen

After creating your spec file, run Codegen for both platforms.

### **Android**

```sh
cd android
./gradlew generateCodegenArtifactsFromSchema
```
