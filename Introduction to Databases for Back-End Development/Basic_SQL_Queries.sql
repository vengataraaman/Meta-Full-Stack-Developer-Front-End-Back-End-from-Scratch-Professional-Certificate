CREATE TABLE
    users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(50) NOT NULL UNIQUE,
        email VARCHAR(255) NOT NULL UNIQUE,
        password_hash VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

INSERT INTO
    users (username, email, password_hash)
VALUES
    ('john_doe', 'john@example.com', 'hash1'),
    ('jane_doe', 'jane@example.com', 'hash2');

-- updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
------------ In MySql ------------
CREATE DATABASE cm_devices;

USE cm_devices;

SHOW tables;

SHOW columns
FROM
    devices;

------------ In SQLite3 ------------
-- .tables -- Display all tables
-- .schema -- Display table structures
-- .databases -- Display databases
-- .schema student -- Display the structure of the student table
-- .help -- Display available commands    
-- PRAGMA table_info(devices); -- Display table structure ie. show columns 
------------------------------------------------
CREATE TABLE
    devices (
        deviceID int,
        deviceName varchar(50),
        price decimal
    );

CREATE TABLE
    stock (deviceID int, quantity int, totalPrice decimal);

CREATE TABLE
    customers (
        username CHAR(9),
        fullName VARCHAR(100),
        email VARCHAR(255)
    );

CREATE TABLE
    feedback (
        feedbackID CHAR(8),
        feedbackType VARCHAR(100),
        comment TEXT (500)
    );

CREATE TABLE
    address (
        id int not null,
        street varchar(255),
        postcode varchar(10),
        town varchar(30) default "Harrow"
    );

-- Alter table COMMENT
ALTER TABLE devices ADD deviceOwner varchar(50) NOT NULL DEFAULT "Ram"
-- Alter table COMMENT
INSERT into
    devices (deviceID, deviceName, price)
CREATE TABLE
    Players (
        playerName VARCHAR(50),
        club VARCHAR(10) DEFAULT "Newport FC",
        city VARCHAR(100) DEFAULT "Newport"
    );

CREATE TABLE
    invoice (
        customerName VARCHAR(50),
        orderDate DATE,
        quantity INT,
        price DECIMAL
    );