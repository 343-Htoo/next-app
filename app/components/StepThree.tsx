import React from 'react'
import { useFormContext ,Controller } from "react-hook-form";
import { Text, TextInput, View } from 'react-native-web'

const StepThree = () => {

  const {
    control,
    formState : {errors} ,
  } = useFormContext();

  return (
    <View>
             <Text style={{color:'white' , fontWeight:'bold' , marginBottom:'5px'}}>Notes</Text>
             <Controller
             name = 'notes'
             control = {control}
             rules = {{ required : "Notes is required"}}
             render = { ( { field : {onChange , onBlur ,value}}) => (
               <TextInput
               value = {value}
               onChangeText = {onChange}
               onBlur = {onBlur}
              multiline={true}
            numberOfLines={5}
            style={{ padding:'10px' , backgroundColor:'white', borderRadius:'10px'}}
            placeholder='Enter your Notes...'
            />
             )}
             />
              {errors.notes && (
                     <Text style={{ color: "red", marginBottom: "15px", marginTop: "5px" }}>
                       {errors.notes.message}
                     </Text>
                   )}
    </View>
  )
}

export default StepThree