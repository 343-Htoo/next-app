import React from "react";
import { useFormContext ,Controller } from "react-hook-form";
import { Text, TextInput, View } from "react-native-web";


const StepTwo = () => {
    const {
      control,
      formState: { errors },
    } = useFormContext();
  

  return (
    <View>
          <View style={{marginBottom : '15px'}}>
            <Text style={{ color: "white", fontWeight: "bold", marginBottom: "5px" }}>
              Career
            </Text>
            <Controller
            name="career"
              control={control}
              rules={{ required: "Career is required!" }}
              render={({ field: { onChange, onBlur, value } }) => (
                <TextInput
                  style={{
                    padding: "10px",
                    backgroundColor: "white",
                    borderRadius: "10px",
                  }}
                  placeholder="Enter your career..."
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                />
              )}
            />
      
            {errors.career && (
              <Text style={{ color: "red", marginBottom: "15px", marginTop: "5px" }}>
                {errors.career.message}
              </Text>
            )}
      
          </View>
          <View style ={{marginBottom:'15px'}}>
              <Text style={{ color: "white", fontWeight: "bold", marginBottom: "5px" }}>
              Address
            </Text>
             <Controller
             name="address"
             control={control}
             rules={{ required : "Address is required"}}
             render={ ({ field : {onBlur, onChange, value}}) => (
               <TextInput
               value={value}
               onBlur={onBlur}
               onChangeText={onChange}
              style={{
                padding: "10px",
                backgroundColor: "white",
                borderRadius: "10px",
              }}
              placeholder="Enter your address..."
            />
             )}
             />
            {errors.address && (
              <Text style={{ color: "red", marginBottom: "15px", marginTop: "5px" }}>
                {errors.address.message}
              </Text>
            )}
          </View>
      
    </View>
  );
};

export default StepTwo
