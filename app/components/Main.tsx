
'use client'
import React, { useState } from "react";
import { SafeAreaView, Text, TouchableOpacity, View } from "react-native-web";
import StepOne from "./StepOne";
import StepTwo from "./StepTwo";
import StepThree from "./StepThree";
import { useForm, Controller, FormProvider } from "react-hook-form"
import { useRouter } from "next/navigation";
import { TouchableOpacityProps } from "react-native";

type WebSafeTouchableOpacityProps = Omit<
  TouchableOpacityProps, 
  'onFocus' | 'onBlur' | 'onLayout' 
>;


type formDatas = {
   name : string;
   email : string;
   phone :string ;
   career : string;
   address : string;
   notes : string;
}
const Main = () => {
    const [currentPage , setCurrentPage] = useState(0);
    const pageTitle= ['Your Information' , 'Your Location' , 'Notes'];
    const route = useRouter();
    const bodyInput = () => {
        if(currentPage === 0){
          return  <StepOne />
        }else if(currentPage === 1){
          return  <StepTwo/>
        }else if(currentPage === 2){
          return  <StepThree/>
        }
    }

    // for validation 
    const methods = useForm({
      defaultValues : {
        name:'',
        email:'',
        phone:'',
        career:'',
        address:'',
        notes: '',
      },
      mode:"onBlur"
    })
    const { trigger, handleSubmit , formState } = methods;
      const {isValid} = formState ;

    // btn
     const nextStep =async () => {
           let fieldsToValidate: (keyof formDatas)[] = [];
           if(currentPage === 0){
            fieldsToValidate = ['name' , 'email','phone'];
           }else if(currentPage === 1){
            fieldsToValidate = ['career' , 'address'];
           }else if(currentPage === 2){
            fieldsToValidate = ['notes']
           }

           if (currentPage < 3){
             const dataVali =  await trigger(fieldsToValidate , {shouldFocus : true})
             if(dataVali){
                 setCurrentPage(currentPage + 1)
             }
           }
    };

    const preStep = () => {
      if(currentPage != 0){
         setCurrentPage(currentPage - 1)
      }
    };

    

   const API_URL =  'http://localhost:3003/fakeformData';

    const onFinalBtn = async (data: formDatas) => {

    try {
        const response = await fetch(API_URL, { 
            method: 'POST',
            headers: {
                'Content-Type': 'Application/json', 
            },
            body: JSON.stringify(data)
        });

        // response
        const result = await response.json(); 
        console.log(result);
         
        //setCurrentPage(3);
        route.push('/ListPage')
    } catch (error) {
        console.error("Error submitting form:", error);
        alert("Data saving failed.");
    };

    
}

  return (
    <FormProvider {...methods}>
    <SafeAreaView
      style={{
        width:'500px', 
        backgroundColor: '#7c86a6',
        borderLeftWidth:5,
        borderLeftColor:'#7b1fa2',
        borderRightWidth:5,
        borderRightColor:'#7b1fa2',
        margin: 50,
        padding: 30,
        borderRadius: 10,
        shadowColor: '#000', 
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 5, 
      }}
    >
      <View>
        <Text
          style={{
            fontSize: 23,
            textAlign:'center',
            fontWeight: '600',
            marginBottom: 5,
            color: 'white',
            textShadowColor: 'violet', 
           textShadowOffset: { width: 2, height: 2 }, 
           textShadowRadius: 5,
          }}
        >
          Welcome to multi-form
        </Text>
        
       <View style={{ marginBottom: 15 }}>
      
          <Text
            style={{
              fontSize: 14,
              fontWeight: 'normal',
              color: 'white', 
              marginBottom: 5,
              textAlign: 'center'
            }}
          >
          
            Step {currentPage + 1} of 3
          </Text>

          
          <View
            style={{
              height: 8,
              backgroundColor: '#504a75',
              borderRadius: 4,
              overflow: 'hidden',
              width: '100%',
            }}
          >
            <View
              style={{
                height: '100%',
                backgroundColor: '#fff', 
                borderRadius: 4,
                width: `${(currentPage /3) * 100}%`,
                transitionDuration: '0.3s',
              }}
            />
          </View>
        </View>

        {/* Header/Body Section Container */}
        <View
          style={{
            padding: 20,
            marginVertical: 15,
            borderRadius: 8,
            borderWidth: 1,
            borderColor: '#ddd',
          }}
        >
          {/* Header Text */}
          <Text style={{ fontWeight: 'bold', marginBottom:'20px', fontSize:15,textAlign:'center', color:'violet' }}>{pageTitle[currentPage]}</Text>

          {/* Body Text */}
          <View>
            {bodyInput()}
          </View>
          
        </View>

        {/* Navigation Buttons Container */}
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginTop: 20,
          }}
        >
         {/* Preview Button */}
          <TouchableOpacity
             onPress={preStep} 
             disabled = {currentPage === 0}
            style={{
              display : currentPage === 0 ? 'none' : '',
              paddingVertical: 12,
              paddingHorizontal: 25,
              backgroundColor:currentPage === 0 ? '#aaa' : '#7b1fa2', 
              borderRadius: 8,
              opacity : currentPage === 0 ? 0.6 : 1 ,
              flex: 1, 
              marginRight: 10, 
              alignItems: 'center',
            }}
            {...{} as WebSafeTouchableOpacityProps}
          >
            <Text
              style={{
                color: 'white',
                fontSize: 16,
                fontWeight: '700',
              }}
            >
              Preview
            </Text>
          </TouchableOpacity>

          {/* Next Button */}
          <TouchableOpacity
         
            onPress={currentPage === 2 ? methods.handleSubmit(onFinalBtn) : nextStep}
            disabled={!isValid || currentPage === 3}
            style={{
              paddingVertical: 12,
              paddingHorizontal: 25,
              backgroundColor: (!isValid || currentPage === 3) ? '#b00ff5' : '#7b1fa2', 
              borderRadius: 8,
              opacity: (!isValid || currentPage === 3) ? 0.6 : 1 ,
              flex: 1, 
              marginLeft: 10,
              alignItems: 'center',
            }}
            {...{} as WebSafeTouchableOpacityProps}
          >

            <Text
              style={{
                color: 'white',
                fontSize: 16,
                fontWeight: '700',
              }}
            >
              { currentPage === 2 ? "Upload" : "Next"}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
    </FormProvider>
  );
};

export default Main;