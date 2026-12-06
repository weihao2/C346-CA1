import React, {useState} from 'react';
import {Alert, View, Text, TextInput, TouchableOpacity} from 'react-native';
import AsyncStorage from "@react-native-async-storage/async-storage";
import {Picker} from "@react-native-picker/picker";
import {styles} from './Styles';

const Edit = ({navigation, route}) => {
    const [task, setTask] = useState(route.params.key);
    const [category, setCategory] = useState(route.params.type);
    const [status, setStatus] = useState(route.params.status);

    const setData = async (value) => {
        await AsyncStorage.setItem("alphadata", value);
        navigation.navigate("Home")
    }

    const handleSave = () => {
        if (!task.trim()) {
            Alert.alert('Empty Task', 'Please enter a task description')
            return
        }
        let myData = JSON.parse(route.params.datastring)
        let oldIndex = 0
        if (route.params.type == "School work") {
            oldIndex = 1
        } else if (route.params.type == "Personal") {
            oldIndex = 2
        }

        let newIndex = 0
        if (category == "School work") {
            newIndex = 1
        } else if (category == "Personal") {
            newIndex = 2
        }

        if (oldIndex == newIndex) {
            myData[oldIndex].data[route.params.index].key = task;
            myData[oldIndex].data[route.params.index].status = status;
        } else {
            myData[oldIndex].data.splice(route.params.index, 1);
            myData[newIndex].data.push({key: task, status: status});
        }
        let stringdata = JSON.stringify(myData)
        setData(stringdata)
    }

    const handleDelete = () => {
        let myData = JSON.parse(route.params.datastring)
        let indexnum = 0;

        if (route.params.type == "School work") {
            indexnum = 1;
        } else if (route.params.type == "Personal") {
            indexnum = 2;
        }
        Alert.alert("Are you sure?", '',
            [{
                text: 'Yes', onPress: () => {
                    myData[indexnum].data.splice(route.params.index, 1);
                    let stringdata = JSON.stringify(myData)
                    setData(stringdata)

                }
            },
                {text: 'No'}])
    }

    return (
        <View style={styles.container}>
            <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                <Text style={styles.buttonTextDark}>← Back</Text>
            </TouchableOpacity>

            <Text style={styles.screenTitle}>Edit Task</Text>

            <View style={styles.formCard}>
                <Text style={styles.label}>Task Name:</Text>
                <TextInput value={task} style={styles.input} onChangeText={(text) => setTask(text)}/>

                <Text style={styles.label}>Category:</Text>
                <View style={styles.pickerContainer}>
                    <Picker selectedValue={category} onValueChange={(value) => setCategory(value)}>
                        <Picker.Item label='Chore' value='Chore'/>
                        <Picker.Item label='School work' value='School work'/>
                        <Picker.Item label='Personal' value='Personal'/>
                    </Picker>
                </View>

                <Text style={styles.label}>Status:</Text>
                <View style={styles.pickerContainer}>
                    <Picker selectedValue={status} onValueChange={(value) => setStatus(value)}>
                        <Picker.Item label='Not Complete' value='Not Complete'/>
                        <Picker.Item label='Completed' value='Completed'/>
                    </Picker>
                </View>
            </View>

            <View style={styles.actionRow}>
                <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
                    <Text style={styles.buttonTextWhite}>Save</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
                    <Text style={styles.buttonTextWhite}>Delete</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

export default Edit;