# Лабораторна робота №4

## Тема

Робота з файловою системою в React Native з використанням бібліотеки expo-file-system.

---

# Студент

Лоскучерявий Дмитро Віталійович  
Група: ВТ-24-1

---

# Мета роботи

Опанування роботи з локальною файловою системою мобільного пристрою у React Native за допомогою бібліотеки expo-file-system.

---

# Технології

- React Native
- Expo SDK 54
- Expo File System Legacy API
- JavaScript

---

# Встановлення та запуск

## Клонування репозиторію

```bash
git clone YOUR_REPOSITORY_LINK
```

---

## Встановлення залежностей

```bash
npm install
```

---

## Запуск проекту

```bash
npx expo start
```

---

# Встановлені бібліотеки

```bash
npx expo install expo-file-system
npx expo install expo-status-bar
```

---

# Реалізований функціонал

## Навігація файловою системою

- Перегляд поточного шляху
- Відображення файлів і папок
- Перехід між папками
- Повернення до попередньої директорії

---

## Створення

- Створення нових папок
- Створення текстових файлів `.txt`

---

## Зчитування

- Відкриття текстових файлів
- Перегляд вмісту файлів

---

## Редагування

- Редагування текстових файлів
- Збереження змін

---

## Видалення

- Видалення файлів
- Видалення папок
- Підтвердження видалення через Alert

---

## Інформація про файл

Для кожного файлу або папки доступно:

- Назва
- Тип
- Розмір
- Дата останньої модифікації

---

## Статистика памʼяті пристрою

На головному екрані відображається:

- Загальний обсяг памʼяті
- Вільний простір
- Зайнятий простір

---

# Структура проекту

```text
lab4
│
├── components
│   └── FileItem.js
│
├── screens
│   └── FileManagerScreen.js
│
├── utils
│   └── fileHelpers.js
│
├── App.js
│
├── package.json
│
└── README.md
```

---

# Особливості реалізації

У Expo SDK 54 частина старих методів expo-file-system є deprecated, тому для стабільної роботи використовується legacy API:

```javascript
import * as FileSystem from "expo-file-system/legacy";
```

---

# Скріншоти

## Головний екран

<img width="591" height="1280" alt="image" src="https://github.com/user-attachments/assets/c4720c65-b896-425b-8186-9a58ac46ea95" />

---

## Створення папки
<img width="591" height="1280" alt="image" src="https://github.com/user-attachments/assets/5fde5c99-dcf0-49f1-92f0-ccbf4543d977" />


---

## Створення файлу
<img width="591" height="1280" alt="image" src="https://github.com/user-attachments/assets/482bec44-43fb-4a89-9e16-54b4b07bb49f" />


---

## Редагування файлу & iнформація про файл
<img width="591" height="1280" alt="image" src="https://github.com/user-attachments/assets/e26524da-b80d-4213-8bf9-8388c935f0ba" />




## Видалення файлу
<img width="591" height="1280" alt="image" src="https://github.com/user-attachments/assets/be4795ae-e1d6-44b1-976f-83b77ed41c37" />


---

# Висновок

У ході виконання лабораторної роботи було реалізовано мобільний файловий менеджер на React Native з підтримкою навігації файловою системою, створення, редагування, перегляду та видалення файлів і папок, а також отримання інформації про файлову систему пристрою.
