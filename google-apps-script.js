/**
 * Google Apps Script для записи данных формы в Google Sheets
 * 
 * ИНСТРУКЦИЯ ПО НАСТРОЙКЕ:
 * 
 * 1. Откройте вашу таблицу Google Sheets:
 *    https://docs.google.com/spreadsheets/d/17ll33YkPR2qDuX6GsOXu6sE3VvNRy5WhgS4WncUgUVg/edit
 * 
 * 2. Перейдите в меню: Расширения → Apps Script
 * 
 * 3. Удалите весь код по умолчанию и вставьте код ниже
 * 
 * 4. Сохраните проект (Ctrl+S или Cmd+S), дайте ему имя, например "Form Handler"
 * 
 * 5. Нажмите "Развернуть" → "Новое развертывание"
 * 
 * 6. Выберите тип: "Веб-приложение"
 * 
 * 7. Настройки:
 *    - Описание: "Form Handler"
 *    - Запускать от имени: "Меня"
 *    - У кого есть доступ: "Все"
 * 
 * 8. Нажмите "Развернуть"
 * 
 * 9. Скопируйте URL веб-приложения (он будет вида: https://script.google.com/...)
 * 
 * 10. Замените 'YOUR_APPS_SCRIPT_URL' в файле assets/js/script.js на скопированный URL
 */

// ID вашей таблицы Google Sheets
const SHEET_ID = '17ll33YkPR2qDuX6GsOXu6sE3VvNRy5WhgS4WncUgUVg';

// Название листа (обычно это "Лист1" или "Sheet1")
const SHEET_NAME = 'Лист1';

/**
 * Функция для обработки POST-запросов
 */
function doPost(e) {
  try {
    // Получаем данные из запроса
    const data = JSON.parse(e.postData.contents);
    
    // Открываем таблицу
    const sheet = SpreadsheetApp.openById(SHEET_ID).getSheetByName(SHEET_NAME);
    
    // Получаем текущую дату и время
    const timestamp = new Date();
    const dateString = Utilities.formatDate(timestamp, Session.getScriptTimeZone(), 'dd.MM.yyyy HH:mm:ss');
    
    // Добавляем данные в таблицу (ФИО, Email, Сообщение, Дата)
    sheet.appendRow([
      data.name || '',
      data.email || '',
      data.message || '',
      dateString
    ]);
    
    // Возвращаем успешный ответ
    return ContentService
      .createTextOutput(JSON.stringify({
        'status': 'success',
        'message': 'Данные успешно сохранены'
      }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    // В случае ошибки возвращаем сообщение об ошибке
    return ContentService
      .createTextOutput(JSON.stringify({
        'status': 'error',
        'message': error.toString()
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * Функция для обработки GET-запросов
 */
function doGet(e) {
  try {
    // Получаем данные из параметров запроса
    const name = e.parameter.name || '';
    const email = e.parameter.email || '';
    const message = e.parameter.message || '';
    
    // Открываем таблицу
    const sheet = SpreadsheetApp.openById(SHEET_ID).getSheetByName(SHEET_NAME);
    
    // Получаем текущую дату и время
    const timestamp = new Date();
    const dateString = Utilities.formatDate(timestamp, Session.getScriptTimeZone(), 'dd.MM.yyyy HH:mm:ss');
    
    // Добавляем данные в таблицу (ФИО, Email, Сообщение, Дата)
    sheet.appendRow([
      name,
      email,
      message,
      dateString
    ]);
    
    // Возвращаем успешный ответ с поддержкой CORS
    return ContentService
      .createTextOutput(JSON.stringify({
        'status': 'success',
        'message': 'Данные успешно сохранены'
      }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    // В случае ошибки возвращаем сообщение об ошибке
    return ContentService
      .createTextOutput(JSON.stringify({
        'status': 'error',
        'message': error.toString()
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

