import React from "react";
import { Controller, useFormContext } from "react-hook-form";
import { Text, TextInput, View } from "react-native-web";

const StepOne = () => {
  const {
    control,
    formState: { errors },
  } = useFormContext();

  return (
    <View>
      <View style={{marginBottom:'15px'}}>
         <Text style={{ color: "white", fontWeight: "bold", marginBottom: "5px" }}>
        Name
      </Text>
      <Controller
        control={control}
        name="name"
        rules={{ required: "Name is required!" }}
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            style={{
              padding: "10px",
              backgroundColor: "white",
              borderRadius: "10px",
            }}
            placeholder="Enter your name..."
            onBlur={onBlur}
            onChangeText={onChange}
            value={value}
          />
        )}
      />

      {errors.name && (
        <Text style={{ color: "red", marginBottom: "15px", marginTop: "5px" }}>
          {errors.name.message}
        </Text>
      )}
      </View>

      <View style={{marginBottom:'15px'}}>
        <Text style={{ color: "white", fontWeight: "bold", marginBottom: "5px" }}>
        Email
      </Text>
       <Controller
       name="email"
       control={control}
       rules={{ required : "Email is required",
        pattern: {
            value: /^\S+@\S+$/i,
            message : 'eg. user@gmail.com'
          }
       }}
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
        placeholder="Enter your Email..."
      />
       )}
       />
      {errors.email && (
        <Text style={{ color: "red", marginBottom: "15px", marginTop: "5px" }}>
          {errors.email.message}
        </Text>
      )}
      </View>

      <View style={{marginBottom:'15px'}}>
        <Text style={{ color: "white", fontWeight: "bold", marginBottom: "5px" }}>
        Phone
      </Text>
      <Controller
      name="phone"
      control={control}
      rules={{
         required : "Phone number is required",
         pattern: {
                     value: /^[0-9]+$/,
                     message: "Only numbers are allowed"
                   }
        }}
      render={ ({ field : {onBlur , onChange, value}}) => (
        <TextInput
       value={value}
       onBlur={onBlur}
       onChangeText={onChange}
        style={{
          padding: "10px",
          backgroundColor: "white",
          borderRadius: "10px",
        }}
        placeholder="Enter your Phone..."
      />
      )}
      />
      {errors.phone && (
        <Text style={{ color: "red", marginBottom: "15px"}}>
          {errors.phone.message}
        </Text>
      )}

      </View>
    </View>
  );
};

export default StepOne;
