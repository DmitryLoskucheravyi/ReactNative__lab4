import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TouchableOpacity,
    TextInput,
    Alert,
    Modal,
    ScrollView,
} from "react-native";

import { useEffect, useState } from "react";

import FileItem from "../components/FileItem";

import {
    ROOT_DIR,
    loadDirectory,
    createFolder,
    createTextFile,
    readFile,
    updateFile,
    deleteItem,
    getStorageInfo,
    formatBytes,
} from "../utils/fileHelpers";

export default function FileManagerScreen() {
    const [currentPath, setCurrentPath] =
        useState(ROOT_DIR);

    const [items, setItems] = useState([]);

    const [storage, setStorage] = useState(null);

    const [folderName, setFolderName] = useState("");

    const [fileName, setFileName] = useState("");

    const [fileContent, setFileContent] = useState("");

    const [selectedFile, setSelectedFile] =
        useState(null);

    const [createFolderModal, setCreateFolderModal] =
        useState(false);

    const [createFileModal, setCreateFileModal] =
        useState(false);

    const [editModal, setEditModal] = useState(false);

    useEffect(() => {
        refresh();
    }, [currentPath]);

    const refresh = async () => {
        const data = await loadDirectory(currentPath);

        setItems(data);

        const storageInfo = await getStorageInfo();

        setStorage(storageInfo);
    };

    const openItem = async (item) => {
        if (item.isDirectory) {
            setCurrentPath(item.path.endsWith("/")
                ? item.path
                : item.path + "/");
        } else {
            const content = await readFile(item.path);

            setSelectedFile(item);

            setFileContent(content);

            setEditModal(true);
        }
    };

    const goBack = () => {
        if (currentPath === ROOT_DIR) {
            return;
        }

        let trimmed = currentPath;

        if (trimmed.endsWith("/")) {
            trimmed = trimmed.slice(0, -1);
        }

        const parts = trimmed.split("/");

        parts.pop();

        const newPath = parts.join("/") + "/";

        setCurrentPath(newPath);
    };

    const handleCreateFolder = async () => {
        if (!folderName.trim()) {
            Alert.alert("Помилка", "Введіть назву папки");
            return;
        }

        const success = await createFolder(
            currentPath,
            folderName
        );

        if (success) {
            setFolderName("");

            setCreateFolderModal(false);

            refresh();
        } else {
            Alert.alert(
                "Помилка",
                "Не вдалося створити папку"
            );
        }
    };

    const handleCreateFile = async () => {
        if (!fileName.trim()) {
            Alert.alert(
                "Помилка",
                "Введіть назву файлу"
            );
            return;
        }

        try {
            const success = await createTextFile(
                currentPath,
                fileName,
                fileContent
            );

            if (success) {
                Alert.alert("Успіх", "Файл створено");

                setFileName("");

                setFileContent("");

                setCreateFileModal(false);

                await refresh();
            } else {
                Alert.alert(
                    "Помилка",
                    "Не вдалося створити файл"
                );
            }
        } catch (error) {
            console.log(error);

            Alert.alert("Помилка", error.message);
        }
    };

    const handleSaveFile = async () => {
        await updateFile(selectedFile.path, fileContent);

        setEditModal(false);

        refresh();
    };

    const handleDelete = (item) => {
        Alert.alert(
            "Видалення",
            `Видалити ${item.name}?`,
            [
                {
                    text: "Скасувати",
                },

                {
                    text: "Видалити",

                    style: "destructive",

                    onPress: async () => {
                        await deleteItem(item.path);

                        refresh();
                    },
                },
            ]
        );
    };

    const showInfo = (item) => {
        Alert.alert(
            "Інформація",
            `Назва: ${item.name}
Тип: ${item.isDirectory ? "Папка" : "Файл"
            }
Розмір: ${formatBytes(item.size)}
Дата зміни: ${new Date(
                item.modificationTime * 1000
            ).toLocaleString()}`
        );
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>
                Файловий менеджер
            </Text>

            <Text style={styles.path}>
                Поточний шлях:
            </Text>

            <Text style={styles.currentPath}>
                {currentPath}
            </Text>

            {storage && (
                <View style={styles.storageBox}>
                    <Text>
                        Загальна памʼять:{" "}
                        {formatBytes(storage.total)}
                    </Text>

                    <Text>
                        Вільно: {formatBytes(storage.free)}
                    </Text>

                    <Text>
                        Зайнято: {formatBytes(storage.used)}
                    </Text>
                </View>
            )}

            <View style={styles.topButtons}>
                <TouchableOpacity
                    style={styles.button}
                    onPress={goBack}
                >
                    <Text style={styles.buttonText}>
                        Назад
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.button}
                    onPress={() =>
                        setCreateFolderModal(true)
                    }
                >
                    <Text style={styles.buttonText}>
                        Папка
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.button}
                    onPress={() =>
                        setCreateFileModal(true)
                    }
                >
                    <Text style={styles.buttonText}>
                        Файл
                    </Text>
                </TouchableOpacity>
            </View>

            <FlatList
                data={items}
                keyExtractor={(item) => item.path}
                renderItem={({ item }) => (
                    <FileItem
                        item={item}
                        onPress={openItem}
                        onDelete={handleDelete}
                        onInfo={showInfo}
                    />
                )}
            />

            <Modal visible={createFolderModal}>
                <View style={styles.modal}>
                    <Text style={styles.modalTitle}>
                        Нова папка
                    </Text>

                    <TextInput
                        placeholder="Назва папки"
                        style={styles.input}
                        value={folderName}
                        onChangeText={setFolderName}
                    />

                    <TouchableOpacity
                        style={styles.button}
                        onPress={handleCreateFolder}
                    >
                        <Text style={styles.buttonText}>
                            Створити
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.cancelBtn}
                        onPress={() =>
                            setCreateFolderModal(false)
                        }
                    >
                        <Text style={styles.buttonText}>
                            Закрити
                        </Text>
                    </TouchableOpacity>
                </View>
            </Modal>

            <Modal visible={createFileModal}>
                <ScrollView contentContainerStyle={styles.modal}>
                    <Text style={styles.modalTitle}>
                        Новий файл
                    </Text>

                    <TextInput
                        placeholder="Назва файлу"
                        style={styles.input}
                        value={fileName}
                        onChangeText={setFileName}
                    />

                    <TextInput
                        placeholder="Вміст"
                        multiline
                        style={styles.textArea}
                        value={fileContent}
                        onChangeText={setFileContent}
                    />

                    <TouchableOpacity
                        style={styles.button}
                        onPress={handleCreateFile}
                    >
                        <Text style={styles.buttonText}>
                            Створити
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.cancelBtn}
                        onPress={() =>
                            setCreateFileModal(false)
                        }
                    >
                        <Text style={styles.buttonText}>
                            Закрити
                        </Text>
                    </TouchableOpacity>
                </ScrollView>
            </Modal>

            <Modal visible={editModal}>
                <ScrollView contentContainerStyle={styles.modal}>
                    <Text style={styles.modalTitle}>
                        Редагування файлу
                    </Text>

                    <TextInput
                        multiline
                        style={styles.textArea}
                        value={fileContent}
                        onChangeText={setFileContent}
                    />

                    <TouchableOpacity
                        style={styles.button}
                        onPress={handleSaveFile}
                    >
                        <Text style={styles.buttonText}>
                            Зберегти
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.cancelBtn}
                        onPress={() => setEditModal(false)}
                    >
                        <Text style={styles.buttonText}>
                            Закрити
                        </Text>
                    </TouchableOpacity>
                </ScrollView>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: "#f2f2f2",
        paddingTop: 50,
    },

    title: {
        fontSize: 28,
        fontWeight: "bold",
        marginBottom: 10,
    },

    path: {
        fontWeight: "bold",
    },

    currentPath: {
        marginBottom: 15,
    },

    storageBox: {
        backgroundColor: "white",
        padding: 15,
        borderRadius: 10,
        marginBottom: 15,
        gap: 5,
    },

    topButtons: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 15,
    },

    button: {
        backgroundColor: "#007bff",
        padding: 12,
        borderRadius: 10,
        minWidth: 90,
        alignItems: "center",
    },

    cancelBtn: {
        backgroundColor: "gray",
        padding: 12,
        borderRadius: 10,
        minWidth: 90,
        alignItems: "center",
        marginTop: 10,
    },

    buttonText: {
        color: "white",
        fontWeight: "bold",
    },

    modal: {
        flexGrow: 1,
        justifyContent: "center",
        padding: 20,
        backgroundColor: "white",
    },

    modalTitle: {
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 20,
    },

    input: {
        borderWidth: 1,
        borderColor: "#ccc",
        padding: 12,
        borderRadius: 10,
        marginBottom: 15,
    },

    textArea: {
        borderWidth: 1,
        borderColor: "#ccc",
        padding: 12,
        borderRadius: 10,
        height: 200,
        textAlignVertical: "top",
        marginBottom: 15,
    },
});