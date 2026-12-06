import React, {useState} from 'react';
import {Alert, StatusBar, SectionList, Text, TouchableOpacity, View} from 'react-native';
import {datasource} from './Data.js';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {styles} from "./Styles";

const Home = ({navigation}) => {

    const [myData, setMyData] = useState([]);

    const getData = async () => {
        let datastr = await AsyncStorage.getItem("alphadata")
        if (datastr != null) {
            let jsondata = JSON.parse(datastr)
            setMyData(jsondata)
        } else {
            setMyData(datasource)
        }
    }

    getData()

    const handleStatus = () => {
        let completed = 0
        let incomplete = 0

        myData.forEach((section) => {
            section.data.forEach((item) => {
                if (item.status === 'Completed') {
                    completed++
                } else {
                    incomplete++
                }
            })
        })
        let total = completed + incomplete
        let percentage = total > 0 ? ((completed / total) * 100).toFixed(1) : 0

        Alert.alert("Overall Status",
            "Completed Tasks:" + completed + "\nIncomplete Tasks:" + incomplete + "\n" + percentage + "% of task completed")
    }

    const renderItem = ({item, index, section}) => {
        let isCompleted = item.status == "Completed";

        return (
            <TouchableOpacity style={styles.taskCard}
                              onPress={() => {
                                  let stringdata = JSON.stringify(myData);
                                  navigation.navigate("Edit",
                                      {
                                          index: index,
                                          type: section.title,
                                          key: item.key,
                                          status: item.status,
                                          datastring: stringdata
                                      })
                              }
                              }
            >
                <Text style={styles.taskText}>{item.key}</Text>
                <View style={[styles.badge, isCompleted ? styles.badgeCompleted : styles.badgeIncomplete]}>
                    <Text
                        style={[styles.badgeText, isCompleted ? styles.badgeTextCompleted : styles.badgeTextIncomplete]}>
                        {item.status}
                    </Text>
                </View>
            </TouchableOpacity>
        );
    };

    return (
        <View style={styles.homeContainer}>
            <StatusBar/>
            <Text style={styles.homeTitle}>My Tasks</Text>
            <SectionList
                sections={myData}
                renderItem={renderItem}
                contentContainerStyle={styles.listContent}
                renderSectionHeader={({section: {title, bgcolor}}) => (
                    <View style={[styles.sectionHeader, {backgroundColor: bgcolor}]}>
                        <Text style={styles.sectionHeaderText}>
                            {title}
                        </Text>
                    </View>
                )}/>
            <View style={styles.bottomButtons}>
                <TouchableOpacity style={styles.addButton}
                                  onPress={() => {
                                      let datastr = JSON.stringify(myData)
                                      navigation.navigate("Add", {datastring: datastr})
                                  }}>
                    <Text style={styles.buttonTextWhite}>Add Task</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.statusButton} onPress={handleStatus}>
                    <Text style={styles.buttonTextDark}>Overall Status</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

export default Home;