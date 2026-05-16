import * as FileSystem from "expo-file-system/legacy";

export const ROOT_DIR = FileSystem.documentDirectory;

export const loadDirectory = async (path) => {
  try {
    const items = await FileSystem.readDirectoryAsync(path);

    const detailedItems = await Promise.all(
      items.map(async (item) => {
        const fullPath = path + item;

        const info = await FileSystem.getInfoAsync(fullPath);

        return {
          name: item,
          path: fullPath,
          isDirectory: info.isDirectory || false,
          size: info.size || 0,
          modificationTime: info.modificationTime || 0,
        };
      })
    );

    detailedItems.sort((a, b) => {
      if (a.isDirectory && !b.isDirectory) return -1;
      if (!a.isDirectory && b.isDirectory) return 1;

      return a.name.localeCompare(b.name);
    });

    return detailedItems;
  } catch (error) {
    console.log("LOAD DIRECTORY ERROR:", error);
    return [];
  }
};

export const createFolder = async (path, folderName) => {
  try {
    const folderUri = path + folderName;

    await FileSystem.makeDirectoryAsync(folderUri, {
      intermediates: true,
    });

    return true;
  } catch (error) {
    console.log("CREATE FOLDER ERROR:", error);
    return false;
  }
};

export const createTextFile = async (
  path,
  fileName,
  content
) => {
  try {
    let safeName = fileName.trim();

    if (!safeName.endsWith(".txt")) {
      safeName += ".txt";
    }

    const fileUri = path + safeName;

    console.log("FILE URI:", fileUri);

    const fileInfo =
      await FileSystem.getInfoAsync(fileUri);

    if (!fileInfo.exists) {
      await FileSystem.writeAsStringAsync(
        fileUri,
        content || ""
      );
    }

    return true;
  } catch (error) {
    console.log("CREATE FILE ERROR:", error);

    return false;
  }
};

export const readFile = async (path) => {
  try {
    return await FileSystem.readAsStringAsync(path);
  } catch (error) {
    console.log("READ FILE ERROR:", error);
    return "";
  }
};

export const updateFile = async (path, content) => {
  try {
    await FileSystem.writeAsStringAsync(path, content);

    return true;
  } catch (error) {
    console.log("UPDATE FILE ERROR:", error);
    return false;
  }
};

export const deleteItem = async (path) => {
  try {
    await FileSystem.deleteAsync(path, {
      idempotent: true,
    });

    return true;
  } catch (error) {
    console.log("DELETE ERROR:", error);
    return false;
  }
};

export const getStorageInfo = async () => {
  try {
    const total =
      await FileSystem.getTotalDiskCapacityAsync();

    const free =
      await FileSystem.getFreeDiskStorageAsync();

    const used = total - free;

    return {
      total,
      free,
      used,
    };
  } catch (error) {
    console.log("STORAGE ERROR:", error);

    return {
      total: 0,
      free: 0,
      used: 0,
    };
  }
};

export const formatBytes = (bytes) => {
  if (bytes < 1024) {
    return bytes + " B";
  }

  if (bytes < 1024 * 1024) {
    return (bytes / 1024).toFixed(2) + " KB";
  }

  if (bytes < 1024 * 1024 * 1024) {
    return (
      bytes /
      (1024 * 1024)
    ).toFixed(2) + " MB";
  }

  return (
    bytes /
    (1024 * 1024 * 1024)
  ).toFixed(2) + " GB";
};