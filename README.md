# КиноКаталог — ПР-4: Git и LocalStorage

## Работа с Git

### 1. Инициализация репозитория
```
git init
git add .
git commit -m "Initial commit"
```

### 2. Подключение удалённого репозитория
```
git remote add origin https://github.com/zxntaured/kinokatalog.git
git branch -M main
git push -u origin main
```

### 3. Создание ветки для LocalStorage
```
git checkout -b feature/LocalStorage
```

### 4. Проверка текущей ветки
```
git branch
```

### 5. Коммит изменений в ветке
```
git add .
git commit -m "feat: add LocalStorage cart persistence"
```

### 6. Пуш ветки в GitHub
```
git push origin feature/LocalStorage
```

### 7. Объединение с главной веткой
```
git checkout main
git merge feature/LocalStorage
git push origin main
```
