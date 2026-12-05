CREATE TABLE
    students (
        id int not null,
        username CHAR(9),
        fullName VARCHAR(100),
        email VARCHAR(255)
    );

----------------------------------------
---------------- ALTER ----------------
----------------------------------------

-- Alter table COMMENT
ALTER TABLE students ADD address VARCHAR(255);

-- Alter table COMMENT
-- Alter table 
ALTER TABLE students
DROP COLUMN address;

-- Alter table
ALTER TABLE students MODIFY address default "Calgary";

-- Alter table
ALTER TABLE students RENAME COLUMN address TO home_address;
-- Alter table
----------------------------------------
---------------- INSERT ----------------
----------------------------------------
INSERT INTO students VALUES (1,"Ram","Baba","ram@gmail.com","ewrewrewr ewrew rewrewrewrew r")

INSERT INTO students VALUES 
(2,"Ram","Baba","ram@gmail.com","ewrewrewr ewrew rewrewrewrew r"),
(3,"Ram1","Baba1","ram@gmail.com","ewrewrewr1 ewrew1 rewrewrewrew r")

INSERT INTO students (id, username, fullname, email, home_address) VALUES 
(2,"Ram","Baba","ram@gmail.com","ewrewrewr ewrew rewrewrewrew r"),
(3,"Ram1","Baba1","ram@gmail.com","ewrewrewr1 ewrew1 rewrewrewrew r")

INSERT INTO players( playerID , playerName , age) 
VALUES 
(11,"Alice", 15),
(12,"Bob", 10), 
(13,"Carol", 11), 
(14,"Don", 25), 
(15,"Elf", 17), 
(16,"Frank", 28), 
(17,"Harry", 12);

----------------------------------------
---------------- SELECT ----------------
----------------------------------------

SELECT * from students

SELECT id, username from customers;

---------------------------------------------------
--------------- INSERT INTO SELECT ---------------
---------------------------------------------------

CREATE TABLE players( playerID int, playerName varchar(50), age int);
CREATE TABLE player_name (name varchar(100))

INSERT INTO players( playerID , playerName , age) VALUES (11,"John", 15), (12,"Doe", 20);

INSERT INTO player_name(name) SELECT playerName FROM players


--------------------------------------
--------------- UPDATE ---------------
---------------------------------------
UPDATE players 
SET playerName="Tom", age=20  
WHERE playerId="2"

--------------------------------------
--------------- DELETE ---------------
---------------------------------------
DELETE FROM players WHERE playerId="2"

DELETE FROM players WHERE age=30

DELETE FROM players
-- Delete all rows in a table 
TRUNCATE TABLE players;


-----------------------------------------------------------------
--------------- SQL Arithmetic Operator Examples  ---------------
-----------------------------------------------------------------

-- SQL Comparison Operators
-- These comparison operators are:
-- | Operator   | What it does                                      |
-- |------------|-------------------------------------------------- |
-- | =          | Checks for equality                               |
-- | <> or !=   | Checks for inequality (not equal)                 |
-- | >          | Checks if something is greater than               |
-- | >=         | Checks if something is greater than or equal to   |
-- | <          | Checks if something is less than                  |
-- | <=         | Checks if something is less than or equal to      |
-- | !<         | Checks if the value of the left operand is not    |
-- |            | less than the value of the right operand          |
-- | !>         | Checks if the value of the left operand is not    |
-- |            | greater than the value of the right operand       |


SELECT playerID + age FROM players; 
SELECT column_name1 - column_name2 FROM table_name;   
SELECT * FROM employee WHERE hours % 2 = 0; 
SELECT * from players WHERE playerID >= 11
SELECT * from players WHERE playerID != 11
UPDATE players SET playerID = playerID + age;

SELECT * from players WHERE playerName = 'Bob'

-------------------------------------------------
-------------- Sorting Filtering  ---------------
-------------------------------------------------

SELECT * from players ORDER BY age
SELECT * from players ORDER BY age ASC
SELECT * from players ORDER BY age DESC

SELECT * from players ORDER BY age ASC, playerID  DESC

SELECT * from players WHERE age BETWEEN 10 AND 20

SELECT * from players WHERE playerName LIKE '%o%'

---------------- SQL WILDCARD PATTERNS -------------------
-- Wildcard    | Meaning                  | Example
-- ------------|--------------------------|---------------
-- %           | Zero or more characters  | LIKE '%o%'
-- _           | Exactly one character    | LIKE 'B_b'
----------------------------------------------------------
SELECT * from players WHERE playerName IN ('Bob', 'Alice')
SELECT * FROM players WHERE playerName IN ('Bob', 'Tom') OR playerName LIKE '%o%';

---------------- SQL OPERATORS ---------------
-- Operator    | Description
-- ------------|---------------------------------------------------------------
-- ALL         | Used to compare a single value to all the values in another
--             | value set.
-- AND         | Allows for multiple conditions in an SQL statement's WHERE
--             | clause. All conditions must be TRUE.
-- ANY         | Used to compare a value to any applicable value in a list
--             | according to the condition.
-- BETWEEN     | Used to search for values within a specified range,
--             | given a minimum value and a maximum value.
-- EXISTS      | Used to check whether a row exists in a specified table
--             | that meets a certain condition.
-- IN          | Used to compare a value to a list of specified values.
--------------------------------------------------------------------------------
-- SELECT * FROM table_name WHERE [condition1] AND [condition2]...AND [conditionN]; 

SELECT * from players WHERE age > 20 AND playerName LIKE '%o%'
SELECT * from players WHERE age > 20 OR playerName LIKE '%o%'
SELECT * from players WHERE age > 20 AND (playerName = "Alice" OR playerName = "Frank")

-- only list the distinct country 
SELECT DISTINCT Country FROM customer;
-- Distinct combination of last name and country 
SELECT DISTINCT LastName, Country FROM customer;

SELECT COUNT(DISTINCT Country) FROM customer; 