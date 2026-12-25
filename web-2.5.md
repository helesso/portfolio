# Web-2.5. Разбор HTTP-запросов

Обе кнопки вызывают fetch. Адреса в обработчиках относительные, поэтому браузер отсчитывает их от каталога страницы занятия.

## 1. «Нажми меня»

- URL запроса — `https://studnet.mf.bmstu.ru/ti/lesson/2.5/this-is-what-you-are-looking-for/`
- Метод — `POST`.
- Тело запроса — `{"key":1798215552303}`. Поле `key` содержит время нажатия в миллисекундах с начала эпохи Unix. При следующем нажатии число изменится.
- Тип данных запроса — `application/json;charset=utf-8`.
- Ответ — `200 OK`. Сервер успешно обработал запрос.
- В теле ответа находится JSON-массив с одним объектом. Значение поля `answer` — строка из 64 шестнадцатеричных символов. При этом сервер указал в заголовке `Content-Type: text/html; charset=UTF-8`.

```json
[{"answer":"f52e02aaebefc3fa094647af8dc0d49a650898b2cb9d42890202899173097feb"}]
```

## 2. «А теперь нажми меня»

- URL запроса — `https://studnet.mf.bmstu.ru/ti/lesson/2.5/broken-link/`
- Метод — `GET`. В вызове fetch метод не указан, поэтому используется GET.
- Тело запроса отсутствует. Параметров в строке запроса тоже нет.
- Ответ — `404 Not Found`. Сервер доступен, но не нашёл ресурс по указанному адресу.
- Тело ответа — HTML-страница с сообщением об ошибке. Заголовок — `Content-Type: text/html; charset=iso-8859-1`.

```html
<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01//EN" "http://www.w3.org/TR/html4/strict.dtd">
<html><head>
<title>404 Not Found</title>
</head><body>
<h1>Not Found</h1>
<p>The requested URL was not found on this server.</p>
</body></html>
```

В обоих случаях сервер вернул HTTP-ответ. При статусе 404 промис fetch выполняется успешно, но свойство `response.ok` равно `false`. Поэтому перед чтением данных нужно проверить статус.
