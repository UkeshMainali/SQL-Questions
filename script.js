/* ══════════════════════════════════════════════════════
   All question data + full filtering/UI logic
══════════════════════════════════════════════════════ */

'use strict';

// ──────────────────────────────────────────
//  QUESTION DATA
// ──────────────────────────────────────────
const RAW_QUESTIONS = [
  // ── HOSPITAL EASY ──
  { database:"Hospital", difficulty:"Easy", completed:true,
    question:"Show all the columns from admissions where the patient was admitted and discharged on the same day.",
    keywords:["admissions","same day","where","select"],
    answer:`SELECT *
FROM admissions
WHERE admission_date = discharge_date;` },

  { database:"Hospital", difficulty:"Easy", completed:true,
    question:"Show the patient id and the total number of admissions for patient_id 579.",
    keywords:["admissions","count","patient_id","aggregate"],
    answer:`SELECT patient_id, COUNT(*) AS total_admissions
FROM admissions
WHERE patient_id = 579;` },

  { database:"Hospital", difficulty:"Easy", completed:true,
    question:"Based on the cities that our patients live in, show unique cities that are in province_id 'NS'.",
    keywords:["patients","distinct","province_id","cities"],
    answer:`SELECT DISTINCT city
FROM patients
WHERE province_id = 'NS';` },

  { database:"Hospital", difficulty:"Easy", completed:true,
    question:"Write a query to find the first_name, last name, and birth date of patients who has height greater than 160 and weight greater than 70.",
    keywords:["patients","height","weight","where","filter"],
    answer:`SELECT first_name, last_name, birth_date
FROM patients
WHERE height > 160
  AND weight > 70;` },

  { database:"Hospital", difficulty:"Easy", completed:true,
    question:"Write a query to find list of patients first_name, last_name, and allergies where allergies are not null and are from the city of 'Hamilton'.",
    keywords:["patients","allergies","not null","city","Hamilton"],
    answer:`SELECT first_name, last_name, allergies
FROM patients
WHERE allergies IS NOT NULL
  AND city = 'Hamilton';` },

  // ── HOSPITAL MEDIUM ──
  { database:"Hospital", difficulty:"Medium", completed:true,
    question:"Show unique birth years from patients and order them by ascending.",
    keywords:["patients","birth_date","year","distinct","order by"],
    answer:`SELECT DISTINCT YEAR(birth_date) AS birth_year
FROM patients
ORDER BY birth_year ASC;` },

  { database:"Hospital", difficulty:"Medium", completed:true,
    question:"Show unique first names from the patients table which only occurs once in the list. For example, if two or more people are named 'John' in the first_name column then don't include their name in the output list. If only 1 person is named 'Leo' then include them in the output.",
    keywords:["patients","first_name","distinct","having","count","group by"],
    answer:`SELECT first_name
FROM patients
GROUP BY first_name
HAVING COUNT(first_name) = 1;` },

  { database:"Hospital", difficulty:"Medium", completed:true,
    question:"Show patient_id and first_name from patients where their first_name start and ends with 's' and is at least 6 characters long.",
    keywords:["patients","like","length","first_name","pattern"],
    answer:`SELECT patient_id, first_name
FROM patients
WHERE first_name LIKE 's%s'
  AND LEN(first_name) >= 6;` },

  { database:"Hospital", difficulty:"Medium", completed:true,
    question:"Show patient_id, first_name, last_name from patients whos diagnosis is 'Dementia'. Primary diagnosis is stored in the admissions table.",
    keywords:["patients","admissions","join","diagnosis","Dementia"],
    answer:`SELECT p.patient_id, p.first_name, p.last_name
FROM patients p
JOIN admissions a ON p.patient_id = a.patient_id
WHERE a.diagnosis = 'Dementia';` },

  { database:"Hospital", difficulty:"Medium", completed:true,
    question:"Display every patient's first_name. Order the list by the length of each name and then by alphabetically.",
    keywords:["patients","first_name","order by","length","alphabetical"],
    answer:`SELECT first_name
FROM patients
ORDER BY LEN(first_name), first_name;` },

  { database:"Hospital", difficulty:"Medium", completed:true,
    question:"Show the total amount of male patients and the total amount of female patients in the patients table. Display the two results in the same row.",
    keywords:["patients","gender","count","conditional","aggregate","pivot"],
    answer:`SELECT
  SUM(CASE WHEN gender = 'M' THEN 1 ELSE 0 END) AS male_count,
  SUM(CASE WHEN gender = 'F' THEN 1 ELSE 0 END) AS female_count
FROM patients;` },

  { database:"Hospital", difficulty:"Medium", completed:true,
    question:"Show first and last name, allergies from patients which have allergies to either 'Penicillin' or 'Morphine'. Show results ordered ascending by allergies then by first_name then by last_name.",
    keywords:["patients","allergies","Penicillin","Morphine","order by","where","in"],
    answer:`SELECT first_name, last_name, allergies
FROM patients
WHERE allergies IN ('Penicillin', 'Morphine')
ORDER BY allergies, first_name, last_name;` },

  { database:"Hospital", difficulty:"Medium", completed:true,
    question:"Show patient_id, diagnosis from admissions. Find patients admitted multiple times for the same diagnosis.",
    keywords:["admissions","group by","having","count","diagnosis","multiple"],
    answer:`SELECT patient_id, diagnosis
FROM admissions
GROUP BY patient_id, diagnosis
HAVING COUNT(*) > 1;` },

  { database:"Hospital", difficulty:"Medium", completed:true,
    question:"Show the city and the total number of patients in the city. Order from most to least patients and then by city name ascending.",
    keywords:["patients","city","count","group by","order by","aggregate"],
    answer:`SELECT city, COUNT(*) AS num_patients
FROM patients
GROUP BY city
ORDER BY num_patients DESC, city ASC;` },

  { database:"Hospital", difficulty:"Medium", completed:true,
    question:"Show first name, last name and role of every person that is either patient or doctor. The roles are either 'Patient' or 'Doctor'.",
    keywords:["patients","doctors","union","role","full name"],
    answer:`SELECT first_name, last_name, 'Patient' AS role
FROM patients
UNION ALL
SELECT first_name, last_name, 'Doctor' AS role
FROM doctors;` },

  { database:"Hospital", difficulty:"Medium", completed:true,
    question:"Show all allergies ordered by popularity. Remove 'NKA' and NULL values from query.",
    keywords:["patients","allergies","count","group by","order by","NKA","null","filter"],
    answer:`SELECT allergies, COUNT(*) AS total_diagnosis
FROM patients
WHERE allergies IS NOT NULL
  AND allergies != 'NKA'
GROUP BY allergies
ORDER BY total_diagnosis DESC;` },

  { database:"Hospital", difficulty:"Medium", completed:true,
    question:"Show all patient's first_name, last_name, and birth_date who were born in the 1970s decade. Sort the list starting from the earliest birth_date.",
    keywords:["patients","birth_date","1970s","between","decade","order by"],
    answer:`SELECT first_name, last_name, birth_date
FROM patients
WHERE birth_date BETWEEN '1970-01-01' AND '1979-12-31'
ORDER BY birth_date ASC;` },

  { database:"Hospital", difficulty:"Medium", completed:true,
    question:"We want to display each patient's full name in a single column. Their last_name in all upper letters must appear first, then first_name in all lower case letters. Separate the last_name and first_name with a comma. Order the list by the first_name in decending order. EX: SMITH,jane",
    keywords:["patients","upper","lower","concat","order by","string","format"],
    answer:`SELECT CONCAT(UPPER(last_name), ',', LOWER(first_name)) AS full_name
FROM patients
ORDER BY first_name DESC;` },

  { database:"Hospital", difficulty:"Medium", completed:true,
    question:"Show the province_id(s), sum of height; where the total sum of its patient's height is greater than or equal to 7,000.",
    keywords:["patients","province_id","sum","height","having","group by","aggregate"],
    answer:`SELECT province_id, SUM(height) AS total_height
FROM patients
GROUP BY province_id
HAVING SUM(height) >= 7000;` },

  { database:"Hospital", difficulty:"Medium", completed:true,
    question:"Show the difference between the largest weight and smallest weight for patients with the last name 'Maroni'.",
    keywords:["patients","weight","max","min","Maroni","aggregate","difference"],
    answer:`SELECT MAX(weight) - MIN(weight) AS weight_difference
FROM patients
WHERE last_name = 'Maroni';` },

  { database:"Hospital", difficulty:"Medium", completed:true,
    question:"Show all of the days of the month (1-31) and how many admission_dates occurred on that day. Sort by the day with most admissions to least admissions.",
    keywords:["admissions","day","count","group by","order by","date","admission_date"],
    answer:`SELECT DAY(admission_date) AS day_of_month,
       COUNT(*) AS num_admissions
FROM admissions
GROUP BY day_of_month
ORDER BY num_admissions DESC;` },

  { database:"Hospital", difficulty:"Medium", completed:true,
    question:"Show the all columns for patient_id 542's most recent admission_date.",
    keywords:["admissions","patient_id","max","admission_date","most recent","subquery"],
    answer:`SELECT *
FROM admissions
WHERE patient_id = 542
  AND admission_date = (
    SELECT MAX(admission_date)
    FROM admissions
    WHERE patient_id = 542
  );` },

  { database:"Hospital", difficulty:"Medium", completed:true,
    question:"Show patient_id, attending_doctor_id, and diagnosis for admissions that match one of the two criteria: 1. patient_id is an odd number and attending_doctor_id is either 1, 5, or 19. 2. attending_doctor_id contains a 2 and the length of patient_id is 3 characters.",
    keywords:["admissions","patient_id","odd","in","cast","length","attending_doctor_id","criteria","or"],
    answer:`SELECT patient_id, attending_doctor_id, diagnosis
FROM admissions
WHERE (patient_id % 2 != 0 AND attending_doctor_id IN (1, 5, 19))
   OR (CAST(attending_doctor_id AS VARCHAR) LIKE '%2%'
       AND LEN(CAST(patient_id AS VARCHAR)) = 3);` },

  { database:"Hospital", difficulty:"Medium", completed:true,
    question:"Show first_name, last_name, and the total number of admissions attended for each doctor. Every admission has been attended by a doctor.",
    keywords:["doctors","admissions","join","count","group by","aggregate"],
    answer:`SELECT d.first_name, d.last_name, COUNT(a.patient_id) AS admissions_total
FROM doctors d
JOIN admissions a ON d.doctor_id = a.attending_doctor_id
GROUP BY d.first_name, d.last_name;` },

  { database:"Hospital", difficulty:"Medium", completed:true,
    question:"For each doctor, display their id, full name, and the first and last admission date they attended.",
    keywords:["doctors","admissions","join","min","max","first","last","date"],
    answer:`SELECT d.doctor_id,
       CONCAT(d.first_name, ' ', d.last_name) AS full_name,
       MIN(a.admission_date) AS first_admission,
       MAX(a.admission_date) AS last_admission
FROM doctors d
JOIN admissions a ON d.doctor_id = a.attending_doctor_id
GROUP BY d.doctor_id, d.first_name, d.last_name;` },

  { database:"Hospital", difficulty:"Medium", completed:true,
    question:"Display the total amount of patients for each province. Order by descending.",
    keywords:["patients","province_names","count","group by","order by","join"],
    answer:`SELECT pn.province_name, COUNT(p.patient_id) AS total_patients
FROM patients p
JOIN province_names pn ON p.province_id = pn.province_id
GROUP BY pn.province_name
ORDER BY total_patients DESC;` },

  { database:"Hospital", difficulty:"Medium", completed:true,
    question:"For every admission, display the patient's full name, their admission diagnosis, and their doctor's full name who diagnosed their problem.",
    keywords:["admissions","patients","doctors","join","full name","diagnosis"],
    answer:`SELECT CONCAT(p.first_name, ' ', p.last_name) AS patient_name,
       a.diagnosis,
       CONCAT(d.first_name, ' ', d.last_name) AS doctor_name
FROM admissions a
JOIN patients p ON a.patient_id = p.patient_id
JOIN doctors d  ON a.attending_doctor_id = d.doctor_id;` },

  { database:"Hospital", difficulty:"Medium", completed:true,
    question:"Display the first name, last name and number of duplicate patients based on their first name and last name.",
    keywords:["patients","first_name","last_name","count","group by","duplicates"],
    answer:`SELECT first_name, last_name, COUNT(*) AS num_of_duplicates
FROM patients
GROUP BY first_name, last_name
HAVING COUNT(*) > 1;` },

  { database:"Hospital", difficulty:"Medium", completed:true,
    question:"Display patient's full name, height in the unit feet rounded to 1 decimal, weight in the unit pounds rounded to 0 decimals, birth_date, gender non abbreviated. Convert CM to feet by dividing by 30.48. Convert KG to pounds by multiplying by 2.205.",
    keywords:["patients","height","weight","convert","round","feet","pounds","gender","full name"],
    answer:`SELECT CONCAT(first_name, ' ', last_name) AS patient_name,
       ROUND(height / 30.48, 1) AS height_feet,
       ROUND(weight * 2.205, 0) AS weight_pounds,
       birth_date,
       CASE gender
         WHEN 'M' THEN 'Male'
         WHEN 'F' THEN 'Female'
         ELSE 'Other'
       END AS gender_full
FROM patients;` },

  { database:"Hospital", difficulty:"Medium", completed:true,
    question:"Show patient_id, first_name, last_name from patients whose does not have any records in the admissions table. (Their patient_id does not exist in any admissions.patient_id rows.)",
    keywords:["patients","admissions","not in","left join","null","exclude","subquery"],
    answer:`SELECT p.patient_id, p.first_name, p.last_name
FROM patients p
LEFT JOIN admissions a ON p.patient_id = a.patient_id
WHERE a.patient_id IS NULL;

-- Alternative:
SELECT patient_id, first_name, last_name
FROM patients
WHERE patient_id NOT IN (SELECT patient_id FROM admissions);` },

  { database:"Hospital", difficulty:"Medium", completed:true,
    question:"Display a single row with max_visits, min_visits, average_visits where the maximum, minimum and average number of admissions per day is calculated. Average is rounded to 2 decimal places.",
    keywords:["admissions","max","min","avg","round","per day","aggregate","subquery"],
    answer:`SELECT MAX(daily_count) AS max_visits,
       MIN(daily_count) AS min_visits,
       ROUND(AVG(CAST(daily_count AS DECIMAL)), 2) AS average_visits
FROM (
  SELECT admission_date, COUNT(*) AS daily_count
  FROM admissions
  GROUP BY admission_date
) AS daily_admissions;` },

  { database:"Hospital", difficulty:"Medium", completed:true,
    question:"Display every patient that has at least one admission and show their most recent admission along with the patient and doctor's full name.",
    keywords:["patients","admissions","doctors","join","max","most recent","full name"],
    answer:`SELECT CONCAT(p.first_name, ' ', p.last_name) AS patient_name,
       a.admission_date,
       CONCAT(d.first_name, ' ', d.last_name) AS doctor_name
FROM admissions a
JOIN patients p ON a.patient_id = p.patient_id
JOIN doctors d  ON a.attending_doctor_id = d.doctor_id
WHERE a.admission_date = (
  SELECT MAX(a2.admission_date)
  FROM admissions a2
  WHERE a2.patient_id = a.patient_id
);` },

  // ── HOSPITAL HARD ──
  { database:"Hospital", difficulty:"Hard", completed:true,
    question:"Show all of the patients grouped into weight groups. Show the total amount of patients in each weight group. Order the list by the weight group decending. For example, if they weight 100 to 109 they are placed in the 100 weight group, 110-119 = 110 weight group, etc.",
    keywords:["patients","weight","group by","floor","truncate","bucket","order by"],
    answer:`SELECT FLOOR(weight / 10) * 10 AS weight_group,
       COUNT(*) AS total_patients
FROM patients
GROUP BY weight_group
ORDER BY weight_group DESC;` },

  { database:"Hospital", difficulty:"Hard", completed:true,
    question:"Show patient_id, weight, height, isObese from the patients table. Display isObese as a boolean 0 or 1. Obese is defined as weight(kg)/(height(m)^2) >= 30. weight is in units kg. height is in units cm.",
    keywords:["patients","weight","height","BMI","obese","case","boolean","calculation"],
    answer:`SELECT patient_id, weight, height,
  CASE
    WHEN weight / POWER(height / 100.0, 2) >= 30 THEN 1
    ELSE 0
  END AS isObese
FROM patients;` },

  { database:"Hospital", difficulty:"Hard", completed:true,
    question:"Show patient_id, first_name, last_name, and attending doctor's specialty. Show only the patients who has a diagnosis as 'Dementia' and the doctor's first name is 'Lisa'. Check patients, admissions, and doctors tables for required information.",
    keywords:["patients","admissions","doctors","join","Dementia","specialty","Lisa","multi-table"],
    answer:`SELECT p.patient_id, p.first_name, p.last_name, d.specialty
FROM patients p
JOIN admissions a ON p.patient_id = a.patient_id
JOIN doctors d    ON a.attending_doctor_id = d.doctor_id
WHERE a.diagnosis = 'Dementia'
  AND d.first_name = 'Lisa';` },

  { database:"Hospital", difficulty:"Hard", completed:true,
    question:"All patients who have gone through admissions, can see their medical documents on our site. Those patients are given a temporary password after their first admission. Show the patient_id and temp_password. The password must be the following, in order: 1. patient_id 2. the numerical length of patient's last_name 3. year of patient's birth_date",
    keywords:["patients","admissions","concat","length","year","password","string","first admission"],
    answer:`SELECT p.patient_id,
       CONCAT(p.patient_id, LEN(p.last_name), YEAR(p.birth_date)) AS temp_password
FROM patients p
JOIN admissions a ON p.patient_id = a.patient_id
GROUP BY p.patient_id, p.last_name, p.birth_date;` },

  { database:"Hospital", difficulty:"Hard", completed:true,
    question:"Each admission costs $50 for patients without insurance, and $10 for patients with insurance. All patients with an even patient_id have insurance. Give each patient a 'Yes' if they have insurance, and a 'No' if they don't have insurance. Add up the admission_total cost for each has_insurance group.",
    keywords:["admissions","insurance","case","even","mod","sum","aggregate","conditional"],
    answer:`SELECT
  CASE WHEN patient_id % 2 = 0 THEN 'Yes' ELSE 'No' END AS has_insurance,
  SUM(CASE WHEN patient_id % 2 = 0 THEN 10 ELSE 50 END) AS cost_after_insurance
FROM admissions
GROUP BY has_insurance;` },

  { database:"Hospital", difficulty:"Hard", completed:true,
    question:"Show the provinces that has more patients identified as 'M' than 'F'. Must only show full province_name.",
    keywords:["patients","province_names","join","group by","having","gender","M","F","count"],
    answer:`SELECT pn.province_name
FROM patients p
JOIN province_names pn ON p.province_id = pn.province_id
GROUP BY pn.province_name
HAVING SUM(CASE WHEN gender = 'M' THEN 1 ELSE 0 END)
     > SUM(CASE WHEN gender = 'F' THEN 1 ELSE 0 END);` },

  { database:"Hospital", difficulty:"Hard", completed:true,
    question:"We are looking for a specific patient. Pull all columns for the patient who matches the following criteria: First_name contains an 'r' after the first two letters. Identifies their gender as 'F'. Born in February, May, or December. Their weight would be between 60kg and 80kg. Their patient_id is an odd number. They are from the city 'Kingston'.",
    keywords:["patients","like","gender","month","weight","between","odd","city","Kingston","filter"],
    answer:`SELECT *
FROM patients
WHERE first_name LIKE '__r%'
  AND gender = 'F'
  AND MONTH(birth_date) IN (2, 5, 12)
  AND weight BETWEEN 60 AND 80
  AND patient_id % 2 != 0
  AND city = 'Kingston';` },

  { database:"Hospital", difficulty:"Hard", completed:true,
    question:"Show the percent of patients that have 'M' as their gender. Round the answer to the nearest hundreth number and in percent form.",
    keywords:["patients","gender","count","percent","round","cast","M","format"],
    answer:`SELECT CONCAT(
  ROUND(
    CAST(SUM(CASE WHEN gender = 'M' THEN 1 ELSE 0 END) AS DECIMAL)
    / COUNT(*) * 100,
    2
  ), '%'
) AS percent_male
FROM patients;` },

  { database:"Hospital", difficulty:"Hard", completed:true,
    question:"For each day display the total amount of admissions on that day. Display the amount changed from the previous date.",
    keywords:["admissions","lag","window function","date","count","difference","previous","change"],
    answer:`SELECT admission_date,
       COUNT(*) AS admission_day_count,
       COUNT(*) - LAG(COUNT(*)) OVER (ORDER BY admission_date) AS admission_count_change
FROM admissions
GROUP BY admission_date;` },

  { database:"Hospital", difficulty:"Hard", completed:true,
    question:"Sort the province names in ascending order in such a way that the province 'Ontario' is always on top.",
    keywords:["province_names","order by","case","Ontario","sort","custom order"],
    answer:`SELECT province_name
FROM province_names
ORDER BY
  CASE WHEN province_name = 'Ontario' THEN 0 ELSE 1 END,
  province_name ASC;` },

  { database:"Hospital", difficulty:"Hard", completed:true,
    question:"We need a breakdown for the total amount of admissions each doctor has started each year. Show the doctor_id, doctor_full_name, specialty, year, total_admissions for that year.",
    keywords:["doctors","admissions","year","group by","count","specialty","join","full name"],
    answer:`SELECT d.doctor_id,
       CONCAT(d.first_name, ' ', d.last_name) AS doctor_full_name,
       d.specialty,
       YEAR(a.admission_date) AS selected_year,
       COUNT(*) AS total_admissions
FROM admissions a
JOIN doctors d ON a.attending_doctor_id = d.doctor_id
GROUP BY d.doctor_id, d.first_name, d.last_name, d.specialty, selected_year
ORDER BY d.doctor_id, selected_year;` },

  // ── NORTHWIND EASY ──
  { database:"Northwind", difficulty:"Easy", completed:false,
    question:"Show the category_name and description from the categories table sorted by category_name.",
    keywords:["categories","category_name","description","order by","sort"],
    answer:`SELECT category_name, description
FROM categories
ORDER BY category_name ASC;` },

  { database:"Northwind", difficulty:"Easy", completed:false,
    question:"Show all the contact_name, address, city of all customers which are not from 'Germany', 'Mexico', 'Spain'.",
    keywords:["customers","contact_name","address","city","not in","where","filter","Germany","Mexico","Spain"],
    answer:`SELECT contact_name, address, city
FROM customers
WHERE country NOT IN ('Germany', 'Mexico', 'Spain');` },

  { database:"Northwind", difficulty:"Easy", completed:false,
    question:"Show order_date, shipped_date, customer_id, Freight of all orders placed on 2018 Feb 26.",
    keywords:["orders","order_date","shipped_date","customer_id","freight","where","date","2018"],
    answer:`SELECT order_date, shipped_date, customer_id, freight
FROM orders
WHERE order_date = '2018-02-26';` },

  { database:"Northwind", difficulty:"Easy", completed:false,
    question:"Show the employee_id, order_id, customer_id, required_date, shipped_date from all orders shipped later than the required date.",
    keywords:["orders","employee_id","order_id","required_date","shipped_date","where","late","compare"],
    answer:`SELECT employee_id, order_id, customer_id, required_date, shipped_date
FROM orders
WHERE shipped_date > required_date;` },

  { database:"Northwind", difficulty:"Easy", completed:false,
    question:"Show all the even numbered Order_id from the orders table.",
    keywords:["orders","order_id","even","mod","where","filter"],
    answer:`SELECT order_id
FROM orders
WHERE order_id % 2 = 0;` },

  { database:"Northwind", difficulty:"Easy", completed:false,
    question:"Show the city, company_name, contact_name of all customers from cities which contains the letter 'L' in the city name, sorted by contact_name.",
    keywords:["customers","city","company_name","contact_name","like","sort","order by"],
    answer:`SELECT city, company_name, contact_name
FROM customers
WHERE city LIKE '%L%'
ORDER BY contact_name ASC;` },

  { database:"Northwind", difficulty:"Easy", completed:false,
    question:"Show the company_name, contact_name, fax number of all customers that has a fax number. (not null)",
    keywords:["customers","company_name","contact_name","fax","not null","where","filter"],
    answer:`SELECT company_name, contact_name, fax
FROM customers
WHERE fax IS NOT NULL;` },

  { database:"Northwind", difficulty:"Easy", completed:false,
    question:"Show the first_name, last_name, hire_date of the most recently hired employee.",
    keywords:["employees","first_name","last_name","hire_date","max","most recent","subquery"],
    answer:`SELECT first_name, last_name, hire_date
FROM employees
WHERE hire_date = (SELECT MAX(hire_date) FROM employees);` },

  { database:"Northwind", difficulty:"Easy", completed:false,
    question:"Show the average unit price rounded to 2 decimal places, the total units in stock, total discontinued products from the products table.",
    keywords:["products","avg","unit_price","round","units_in_stock","discontinued","count","aggregate"],
    answer:`SELECT ROUND(AVG(unit_price), 2)  AS avg_unit_price,
       SUM(units_in_stock)           AS total_in_stock,
       SUM(discontinued)             AS total_discontinued
FROM products;` },

  // ── NORTHWIND MEDIUM ──
  { database:"Northwind", difficulty:"Medium", completed:false,
    question:"Show the ProductName, CompanyName, CategoryName from the products, suppliers, and categories table.",
    keywords:["products","suppliers","categories","join","product_name","company_name","category_name","multi-table"],
    answer:`SELECT p.product_name, s.company_name, c.category_name
FROM products p
JOIN suppliers   s ON p.supplier_id  = s.supplier_id
JOIN categories  c ON p.category_id  = c.category_id;` },

  { database:"Northwind", difficulty:"Medium", completed:false,
    question:"Show the category_name and the average product unit price for each category rounded to 2 decimal places.",
    keywords:["categories","products","join","category_name","avg","unit_price","round","group by"],
    answer:`SELECT c.category_name,
       ROUND(AVG(p.unit_price), 2) AS avg_unit_price
FROM products p
JOIN categories c ON p.category_id = c.category_id
GROUP BY c.category_name;` },

  { database:"Northwind", difficulty:"Medium", completed:false,
    question:"Show the city, company_name, contact_name from the customers and suppliers table merged together. Create a column which contains 'customers' or 'suppliers' depending on the table it came from.",
    keywords:["customers","suppliers","union","city","company_name","contact_name","merge","label"],
    answer:`SELECT city, company_name, contact_name, 'customers' AS relationship
FROM customers
UNION ALL
SELECT city, company_name, contact_name, 'suppliers' AS relationship
FROM suppliers;` },

  { database:"Northwind", difficulty:"Medium", completed:false,
    question:"Show the total amount of orders for each year/month.",
    keywords:["orders","year","month","count","group by","date","aggregate"],
    answer:`SELECT YEAR(order_date)  AS order_year,
       MONTH(order_date) AS order_month,
       COUNT(*)          AS total_orders
FROM orders
GROUP BY order_year, order_month
ORDER BY order_year, order_month;` },

  // ── NORTHWIND HARD ──
  { database:"Northwind", difficulty:"Hard", completed:false,
    question:"Show the employee's first_name and last_name, a 'num_orders' column with a count of the orders taken, and a column called 'Shipped' that displays 'On Time' if the order shipped_date is less or equal to the required_date, 'Late' if the order shipped late, 'Not Shipped' if shipped_date is null. Order by employee last_name, then by first_name, and then descending by number of orders.",
    keywords:["employees","orders","join","count","case","shipped_date","required_date","null","on time","late","group by","order by"],
    answer:`SELECT e.first_name,
       e.last_name,
       COUNT(o.order_id) AS num_orders,
       CASE
         WHEN o.shipped_date IS NULL               THEN 'Not Shipped'
         WHEN o.shipped_date <= o.required_date    THEN 'On Time'
         ELSE 'Late'
       END AS Shipped
FROM employees e
JOIN orders o ON e.employee_id = o.employee_id
GROUP BY e.first_name, e.last_name, Shipped
ORDER BY e.last_name, e.first_name, num_orders DESC;` },

  { database:"Northwind", difficulty:"Hard", completed:false,
    question:"Show how much money the company lost due to giving discounts each year, order the years from most recent to least recent. Round to 2 decimal places.",
    keywords:["orders","order_details","discount","year","sum","round","revenue loss","aggregate","group by","order by"],
    answer:`SELECT YEAR(o.order_date) AS order_year,
       ROUND(
         SUM(od.unit_price * od.quantity * od.discount),
         2
       ) AS money_lost
FROM orders o
JOIN order_details od ON o.order_id = od.order_id
GROUP BY order_year
ORDER BY order_year DESC;` },
];

// ──────────────────────────────────────────
//  STATE
// ──────────────────────────────────────────
let questions = [];
let filterDB      = new Set(["Hospital","Northwind"]);
let filterDiff    = new Set(["Easy","Medium","Hard"]);
let filterStatus  = new Set(["completed","incomplete"]);
let searchText    = "";
let favOnly       = false;
let noteDebounces = {};

// ──────────────────────────────────────────
//  LOCAL STORAGE
// ──────────────────────────────────────────
const LS_COMPLETED = "sqlnav_completed";
const LS_FAVS      = "sqlnav_favs";
const LS_NOTES     = "sqlnav_notes";
const LS_THEME     = "sqlnav_theme";

function loadStorage() {
  const completed = JSON.parse(localStorage.getItem(LS_COMPLETED) || "{}");
  const favs      = JSON.parse(localStorage.getItem(LS_FAVS)      || "{}");
  const notes     = JSON.parse(localStorage.getItem(LS_NOTES)     || "{}");

  questions = RAW_QUESTIONS.map((q, i) => ({
    ...q,
    id: i,
    completed: completed.hasOwnProperty(i) ? completed[i] : false,
    fav:       !!favs[i],
    note:      notes[i] || "",
  }));
}

function saveCompleted() {
  const obj = {};
  questions.forEach(q => { obj[q.id] = q.completed; });
  localStorage.setItem(LS_COMPLETED, JSON.stringify(obj));
}

function saveFavs() {
  const obj = {};
  questions.forEach(q => { if(q.fav) obj[q.id] = true; });
  localStorage.setItem(LS_FAVS, JSON.stringify(obj));
}

function saveNotes() {
  const obj = {};
  questions.forEach(q => { if(q.note) obj[q.id] = q.note; });
  localStorage.setItem(LS_NOTES, JSON.stringify(obj));
}

// ──────────────────────────────────────────
//  THEME
// ──────────────────────────────────────────
function applyTheme(t) {
  document.documentElement.setAttribute("data-theme", t);
  localStorage.setItem(LS_THEME, t);
}

function initTheme() {
  const saved = localStorage.getItem(LS_THEME) || "dark";
  applyTheme(saved);
}

// ──────────────────────────────────────────
//  STATS & PROGRESS
// ──────────────────────────────────────────
function updateStats() {
  const total     = questions.length;
  const done      = questions.filter(q => q.completed).length;
  const remaining = total - done;
  const pct       = total ? Math.round(done / total * 100) : 0;

  animateNum("statTotal", total);
  animateNum("statDone",  done);
  animateNum("statLeft",  remaining);
  document.getElementById("statPct").textContent = pct + "%";

  setBar("progOverall",  pct, "progOverallPct");

  const calcPct = (arr) => {
    if (!arr.length) return 0;
    return Math.round(arr.filter(q => q.completed).length / arr.length * 100);
  };

  setBar("progHospital",  calcPct(questions.filter(q=>q.database==="Hospital")),  "progHospitalPct");
  setBar("progNorthwind", calcPct(questions.filter(q=>q.database==="Northwind")), "progNorthwindPct");
  setBar("progEasy",      calcPct(questions.filter(q=>q.difficulty==="Easy")),    "progEasyPct");
  setBar("progMedium",    calcPct(questions.filter(q=>q.difficulty==="Medium")),  "progMediumPct");
  setBar("progHard",      calcPct(questions.filter(q=>q.difficulty==="Hard")),    "progHardPct");

  // Pill counts (raw totals, unaffected by filter)
  document.getElementById("countHospital").textContent  = questions.filter(q=>q.database==="Hospital").length;
  document.getElementById("countNorthwind").textContent = questions.filter(q=>q.database==="Northwind").length;
  document.getElementById("countEasy").textContent      = questions.filter(q=>q.difficulty==="Easy").length;
  document.getElementById("countMedium").textContent    = questions.filter(q=>q.difficulty==="Medium").length;
  document.getElementById("countHard").textContent      = questions.filter(q=>q.difficulty==="Hard").length;
  document.getElementById("countCompleted").textContent = questions.filter(q=>q.completed).length;
  document.getElementById("countIncomplete").textContent= questions.filter(q=>!q.completed).length;
}

function setBar(barId, pct, pctId) {
  document.getElementById(barId).style.width = pct + "%";
  document.getElementById(pctId).textContent  = pct + "%";
}

function animateNum(id, target) {
  const el = document.getElementById(id);
  const start = parseInt(el.textContent) || 0;
  if (start === target) return;
  const diff = target - start;
  const steps = 18;
  let step = 0;
  const t = setInterval(() => {
    step++;
    el.textContent = Math.round(start + diff * (step/steps));
    if (step >= steps) clearInterval(t);
  }, 16);
}

// ──────────────────────────────────────────
//  FILTERING
// ──────────────────────────────────────────
function getFiltered() {
  const kw = searchText.toLowerCase().trim();
  return questions.filter(q => {
    if (!filterDB.has(q.database)) return false;
    if (!filterDiff.has(q.difficulty)) return false;
    const statusKey = q.completed ? "completed" : "incomplete";
    if (!filterStatus.has(statusKey)) return false;
    if (favOnly && !q.fav) return false;
    if (kw) {
      const hay = (q.question + " " + q.database + " " + q.difficulty + " " + q.keywords.join(" ")).toLowerCase();
      if (!hay.includes(kw)) return false;
    }
    return true;
  });
}

// ──────────────────────────────────────────
//  RENDER
// ──────────────────────────────────────────
function render() {
  const filtered = getFiltered();
  const list = document.getElementById("questionsList");
  const empty = document.getElementById("emptyState");
  const badge = document.getElementById("countBadge");
  const label = document.getElementById("showingLabel");

  badge.textContent = filtered.length;
  label.textContent = filtered.length === questions.length
    ? "Showing all questions"
    : `Showing ${filtered.length} of ${questions.length}`;

  if (!filtered.length) {
    list.innerHTML = "";
    empty.style.display = "block";
    return;
  }
  empty.style.display = "none";

  // Track expanded state before re-render
  const expanded = new Set();
  document.querySelectorAll(".q-card.expanded").forEach(el => {
    expanded.add(parseInt(el.dataset.id));
  });

  list.innerHTML = "";
  filtered.forEach((q, idx) => {
    const card = buildCard(q, idx + 1, expanded.has(q.id));
    list.appendChild(card);
  });
}

function buildCard(q, num, isExpanded) {
  const card = document.createElement("div");
  card.className = "q-card" + (q.completed ? " completed" : "") + (isExpanded ? " expanded" : "");
  card.dataset.id = q.id;

  const diffClass = q.difficulty.toLowerCase();

  card.innerHTML = `
    <div class="q-card-top">
      <span class="q-num">#${String(num).padStart(2,"0")}</span>
      <div class="q-meta">
        <span class="diff-badge ${diffClass}">${q.difficulty}</span>
        <span class="db-badge">${q.database}</span>
      </div>
      <div class="q-body">
        <p class="q-text">${escHtml(q.question)}</p>
      </div>
      <div class="q-actions">
        <button class="btn-fav${q.fav ? " active" : ""}" title="Favorite">★</button>
        <button class="btn-answer" title="View Answer">⌥ Answer</button>
        <button class="btn-toggle">${q.completed ? "Undo" : "Done"}</button>
        <button class="btn-expand" title="Expand">▾</button>
      </div>
    </div>
    <div class="q-card-detail">
      <div class="detail-row">
        <div class="detail-label">Keywords</div>
        <div class="kw-list">${q.keywords.map(k=>`<span class="kw-pill">${escHtml(k)}</span>`).join("")}</div>
      </div>
      <div class="answer-block" style="display:none;">
        <div class="answer-header">
          <span class="detail-label" style="margin:0;">SQL Answer</span>
          <button class="btn-copy-sql" title="Copy SQL">⎘ Copy</button>
        </div>
        <pre class="sql-code"><code>${highlightSQL(q.answer || '-- No answer available')}</code></pre>
      </div>
      <div class="detail-row">
        <div class="detail-label">Personal Notes</div>
        <textarea class="notes-input" placeholder="Add your notes here…" data-id="${q.id}">${escHtml(q.note)}</textarea>
      </div>
    </div>
  `;

  // Events
  card.querySelector(".btn-toggle").addEventListener("click", e => {
    e.stopPropagation();
    toggleComplete(q.id);
  });

  card.querySelector(".btn-fav").addEventListener("click", e => {
    e.stopPropagation();
    toggleFav(q.id);
  });

  card.querySelector(".btn-expand").addEventListener("click", e => {
    e.stopPropagation();
    card.classList.toggle("expanded");
  });

  card.querySelector(".q-card-top").addEventListener("click", () => {
    card.classList.toggle("expanded");
  });

  // Answer toggle
  card.querySelector(".btn-answer").addEventListener("click", e => {
    e.stopPropagation();
    const answerBlock = card.querySelector(".answer-block");
    const btn = card.querySelector(".btn-answer");
    const isVisible = answerBlock.style.display !== "none";
    if (!card.classList.contains("expanded")) {
      card.classList.add("expanded");
    }
    answerBlock.style.display = isVisible ? "none" : "block";
    btn.classList.toggle("active", !isVisible);
    btn.textContent = isVisible ? "⌥ Answer" : "⌥ Hide";
  });

  // Copy SQL
  card.querySelector(".btn-copy-sql").addEventListener("click", e => {
    e.stopPropagation();
    const code = card.querySelector(".sql-code code").textContent;
    navigator.clipboard.writeText(code).then(() => {
      const btn = card.querySelector(".btn-copy-sql");
      btn.textContent = "✓ Copied!";
      btn.classList.add("copied");
      setTimeout(() => {
        btn.textContent = "⎘ Copy";
        btn.classList.remove("copied");
      }, 1800);
    });
  });

  const ta = card.querySelector(".notes-input");
  ta.addEventListener("input", e => {
    const id = parseInt(e.target.dataset.id);
    clearTimeout(noteDebounces[id]);
    noteDebounces[id] = setTimeout(() => {
      questions[id].note = e.target.value;
      saveNotes();
    }, 600);
    e.stopPropagation();
  });
  ta.addEventListener("click", e => e.stopPropagation());

  return card;
}

function escHtml(s) {
  return String(s)
    .replace(/&/g,"&amp;")
    .replace(/</g,"&lt;")
    .replace(/>/g,"&gt;")
    .replace(/"/g,"&quot;");
}

// ──────────────────────────────────────────
//  SQL SYNTAX HIGHLIGHTER
// ──────────────────────────────────────────
const SQL_KEYWORDS = [
  "SELECT","FROM","WHERE","JOIN","LEFT","RIGHT","INNER","OUTER","FULL","CROSS",
  "ON","AS","AND","OR","NOT","IN","IS","NULL","LIKE","BETWEEN","EXISTS",
  "GROUP","BY","ORDER","HAVING","LIMIT","OFFSET","DISTINCT","ALL","UNION",
  "INSERT","INTO","VALUES","UPDATE","SET","DELETE","CREATE","TABLE","ALTER",
  "DROP","INDEX","VIEW","CASE","WHEN","THEN","ELSE","END","IF",
  "COUNT","SUM","AVG","MAX","MIN","ROUND","FLOOR","CEIL","CEILING",
  "CONCAT","LEN","LENGTH","UPPER","LOWER","TRIM","YEAR","MONTH","DAY",
  "CAST","CONVERT","COALESCE","NULLIF","ISNULL","POWER","LAG","LEAD",
  "OVER","PARTITION","ROW_NUMBER","RANK","DENSE_RANK","ASC","DESC",
  "WITH","CTE","RECURSIVE","EXCEPT","INTERSECT","PRIMARY","FOREIGN","KEY",
  "REFERENCES","CONSTRAINT","DEFAULT","UNIQUE","NOT NULL","AUTO_INCREMENT",
];

function highlightSQL(raw) {
  // Escape HTML first
  let s = escHtml(raw);

  // Comments (-- ...)
  s = s.replace(/(--[^\n]*)/g, '<span class="sql-comment">$1</span>');

  // Strings ('...')
  s = s.replace(/('(?:[^'\\]|\\.)*')/g, '<span class="sql-string">$1</span>');

  // Numbers
  s = s.replace(/\b(\d+(?:\.\d+)?)\b/g, '<span class="sql-number">$1</span>');

  // Keywords (case-insensitive, whole word)
  const kwPattern = new RegExp(`\\b(${SQL_KEYWORDS.join("|")})\\b`, "gi");
  s = s.replace(kwPattern, '<span class="sql-kw">$1</span>');

  // Functions already matched above via keyword list — highlight parens
  s = s.replace(/(\(|\))/g, '<span class="sql-paren">$1</span>');

  return s;
}

// ──────────────────────────────────────────
//  ACTIONS
// ──────────────────────────────────────────
function toggleComplete(id) {
  questions[id].completed = !questions[id].completed;
  saveCompleted();
  updateStats();
  render();
}

function toggleFav(id) {
  questions[id].fav = !questions[id].fav;
  saveFavs();
  render();
}

// ──────────────────────────────────────────
//  FILTER PILLS
// ──────────────────────────────────────────
function bindPills() {
  document.querySelectorAll("[data-db]").forEach(btn => {
    btn.addEventListener("click", () => {
      const db = btn.dataset.db;
      if (filterDB.has(db)) { filterDB.delete(db); btn.classList.remove("active"); }
      else                  { filterDB.add(db);    btn.classList.add("active"); }
      render();
    });
  });

  document.querySelectorAll("[data-diff]").forEach(btn => {
    btn.addEventListener("click", () => {
      const d = btn.dataset.diff;
      if (filterDiff.has(d)) { filterDiff.delete(d); btn.classList.remove("active"); }
      else                   { filterDiff.add(d);    btn.classList.add("active"); }
      render();
    });
  });

  document.querySelectorAll("[data-status]").forEach(btn => {
    btn.addEventListener("click", () => {
      const s = btn.dataset.status;
      if (filterStatus.has(s)) { filterStatus.delete(s); btn.classList.remove("active"); }
      else                     { filterStatus.add(s);    btn.classList.add("active"); }
      render();
    });
  });

  document.getElementById("favFilter").addEventListener("click", function() {
    favOnly = !favOnly;
    this.classList.toggle("active", favOnly);
    this.dataset.fav = String(favOnly);
    render();
  });

  document.getElementById("searchInput").addEventListener("input", function() {
    searchText = this.value;
    render();
  });

  document.getElementById("btnClearFilters").addEventListener("click", () => {
    filterDB     = new Set(["Hospital","Northwind"]);
    filterDiff   = new Set(["Easy","Medium","Hard"]);
    filterStatus = new Set(["completed","incomplete"]);
    searchText   = "";
    favOnly      = false;
    document.getElementById("searchInput").value = "";
    document.querySelectorAll(".pill").forEach(p => p.classList.add("active"));
    document.getElementById("favFilter").classList.remove("active");
    render();
  });
}

// ──────────────────────────────────────────
//  SCHEMA MODAL
// ──────────────────────────────────────────
const SCHEMA_IMGS = {
  Hospital: "hospital_schema.png",
  Northwind: "northwind_schema.png",
};
let activeSchemaTab = null;

function openSchema() {
  const dbs = [...filterDB];
  if (!dbs.length) {
    alert("Select at least one database in the filters first.");
    return;
  }

  const modal   = document.getElementById("schemaModal");
  const tabs    = document.getElementById("modalTabs");
  const img     = document.getElementById("schemaImg");
  const missing = document.getElementById("schemaMissing");
  const imgWrap = document.getElementById("schemaImgWrap");

  tabs.innerHTML = "";
  dbs.forEach(db => {
    const btn = document.createElement("button");
    btn.className = "modal-tab" + (db === dbs[0] ? " active" : "");
    btn.textContent = db;
    btn.addEventListener("click", () => {
      tabs.querySelectorAll(".modal-tab").forEach(t => t.classList.remove("active"));
      btn.classList.add("active");
      switchSchemaTab(db, img, imgWrap, missing);
    });
    tabs.appendChild(btn);
  });

  switchSchemaTab(dbs[0], img, imgWrap, missing);
  modal.classList.add("open");
}

function switchSchemaTab(db, img, imgWrap, missing) {
  activeSchemaTab = db;
  img.classList.remove("zoomed");
  img.src = SCHEMA_IMGS[db];
  img.onerror = () => {
    imgWrap.style.display = "none";
    missing.style.display = "block";
  };
  img.onload = () => {
    imgWrap.style.display = "block";
    missing.style.display = "none";
  };
}

function bindSchemaModal() {
  document.getElementById("btnSchema").addEventListener("click", openSchema);
  document.getElementById("modalClose").addEventListener("click", () => {
    document.getElementById("schemaModal").classList.remove("open");
  });
  document.getElementById("schemaModal").addEventListener("click", function(e) {
    if (e.target === this) this.classList.remove("open");
  });
  document.getElementById("schemaImg").addEventListener("click", function() {
    this.classList.toggle("zoomed");
  });
}

// ──────────────────────────────────────────
//  MOBILE SIDEBAR
// ──────────────────────────────────────────
function bindSidebar() {
  const sidebar = document.getElementById("filterSidebar");
  document.getElementById("fabFilter").addEventListener("click", () => {
    sidebar.classList.toggle("open");
  });
  document.getElementById("sidebarClose").addEventListener("click", () => {
    sidebar.classList.remove("open");
  });
}

// ──────────────────────────────────────────
//  THEME TOGGLE
// ──────────────────────────────────────────
function bindTheme() {
  document.getElementById("themeToggle").addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    applyTheme(current === "dark" ? "light" : "dark");
  });
}

// ──────────────────────────────────────────
//  EXPORT / IMPORT / RESET
// ──────────────────────────────────────────
function bindDataControls() {
  document.getElementById("btnExport").addEventListener("click", () => {
    const data = {
      completed: {},
      favs: {},
      notes: {},
    };
    questions.forEach(q => {
      data.completed[q.id] = q.completed;
      if (q.fav)  data.favs[q.id]  = true;
      if (q.note) data.notes[q.id] = q.note;
    });
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "sql_navigator_progress.json";
    a.click();
    URL.revokeObjectURL(a.href);
  });

  document.getElementById("btnImport").addEventListener("click", () => {
    document.getElementById("importFile").click();
  });

  document.getElementById("importFile").addEventListener("change", function() {
    const file = this.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        if (data.completed) localStorage.setItem(LS_COMPLETED, JSON.stringify(data.completed));
        if (data.favs)      localStorage.setItem(LS_FAVS,      JSON.stringify(data.favs));
        if (data.notes)     localStorage.setItem(LS_NOTES,     JSON.stringify(data.notes));
        loadStorage();
        updateStats();
        render();
        alert("Progress imported successfully!");
      } catch {
        alert("Invalid JSON file.");
      }
    };
    reader.readAsText(file);
    this.value = "";
  });

  document.getElementById("btnReset").addEventListener("click", () => {
    if (!confirm("Reset ALL progress? This cannot be undone.")) return;
    // Explicitly write every question as false so loadStorage never falls back to hardcoded values
    const allFalse = {};
    RAW_QUESTIONS.forEach((_, i) => { allFalse[i] = false; });
    localStorage.setItem(LS_COMPLETED, JSON.stringify(allFalse));
    localStorage.removeItem(LS_FAVS);
    localStorage.removeItem(LS_NOTES);
    loadStorage();
    updateStats();
    render();
  });
}

// ──────────────────────────────────────────
//  INIT
// ──────────────────────────────────────────
function init() {
  initTheme();
  loadStorage();
  bindPills();
  bindSchemaModal();
  bindSidebar();
  bindTheme();
  bindDataControls();
  updateStats();
  render();
}

document.addEventListener("DOMContentLoaded", init);