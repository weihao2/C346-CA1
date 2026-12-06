import React, {useState} from 'react';
import {StatusBar, View, Text, TextInput, Alert, TouchableOpacity} from 'react-native';
import {Picker} from '@react-native-picker/picker';
import {datasource} from './Data';
import AsyncStorage from "@react-native-async-storage/async-storage";
import {styles} from './Styles';

const Add = ({navigation, route}) => {
    const [task, setTask] = useState("");
    const [category, setCategory] = useState("Chore");

    const setData = async (value) => {
        await AsyncStorage.setItem("alphadata", value);
        navigation.navigate("Home")
    }

    const handleSubmit = () => {
        if (!task.trim()) {
            Alert.alert('Empty Task', 'Please enter a task description')
            return
        }
        let myData = JSON.parse(route.params.datastring)
        let item = {key: task, status: "Not Complete"};
        let indexnum = 0;

        if (category == "School work") {
            indexnum = 1;
        } else if (category == "Personal") {
            indexnum = 2;
        }
        myData[indexnum].data.push(item);
        let stringdata = JSON.stringify(myData);
        setData(stringdata);
    }

    return (
        <View style={styles.container}>
            <StatusBar/>
            <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                <Text style={styles.buttonTextDark}>← Back</Text>
            </TouchableOpacity>

            <Text style={styles.screenTitle}>Add Task</Text>

            <View style={styles.formCard}>
                <Text style={styles.label}>Task Name:</Text>
                <TextInput style={styles.input} onChangeText={(text) => setTask(text)}/>

                <Text style={styles.label}>Category:</Text>
                <View style={styles.pickerContainer}>
                    <Picker selectedValue={category} onValueChange={(value) => setCategory(value)}>
                        <Picker.Item label='Chore' value='Chore'/>
                        <Picker.Item label='School work' value='School work'/>
                        <Picker.Item label='Personal' value='Personal'/>
                    </Picker>
                </View>
            </View>

            <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
                <Text style={styles.buttonTextWhite}>Submit</Text>
            </TouchableOpacity>
        </View>
    );
};

export default Add;