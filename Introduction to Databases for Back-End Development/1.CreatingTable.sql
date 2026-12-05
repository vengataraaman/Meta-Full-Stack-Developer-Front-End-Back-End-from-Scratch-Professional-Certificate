CREATE TABLE
    customers (
        CustomerId INT,
        FirstName VARCHAR(40),
        LastName VARCHAR(20),
        Company VARCHAR(80),
        Address VARCHAR(70),
        City VARCHAR(40),
        State VARCHAR(40),
        Country VARCHAR(40),
        PostalCode VARCHAR(10),
        Phone VARCHAR(24),
        Fax VARCHAR(24),
        Email VARCHAR(60),
        SupportRapid INT
    );

CREATE TABLE
    Customers (
        CustomerID int NOT NULL,
        Name VARCHAR(50),
        PRIMARY KEY (CustomerID)
    );

CREATE TABLE
    Orders (
        OrderID int NOT NULL,
        CustomerID int,
        PRIMARY KEY (OrderID),
        FOREIGN KEY (CustomerID) REFERENCES customers (CustomersID)
    );

CREATE TABLE
    Surgery (
        DoctorID VARCHAR(10),
        DoctorName VARCHAR(50),
        Region VARCHAR(20),
        PatientID VARCHAR(10),
        PatientName VARCHAR(50),
        SurgeryNumber INT,
        Council VARCHAR(20),
        Postcode VARCHAR(10),
        SlotID VARCHAR(5),
        TotalCost Decimal
    );

CREATE TABLE
    Patient (
        PatientID VARCHAR(10) NOT NULL,
        PatientName VARCHAR(50),
        SlotID VARCHAR(10) NOT NULL,
        TotalCost Decimal,
        CONSTRAINT PK_Patient PRIMARY KEY (PatientID, SlotID)
    );

CREATE TABLE
    Doctor (
        DoctorID VARCHAR(10),
        DoctorName VARCHAR(50),
        PRIMARY KEY (DoctorID)
    );

CREATE TABLE
    Surgery (
        SurgeryNumber INT NOT NULL,
        Region VARCHAR(20),
        Council VARCHAR(20),
        Postcode VARCHAR(10),
        PRIMARY KEY (SurgeryNumber)
    );

CREATE TABLE
    Patient (
        PatientID VARCHAR(10) NOT NULL,
        PatientName,
        VARCHAR(50),
        PRIMARY KEY (PatientID)
    );

CREATE TABLE
    Appointments (
        AppointmentID INT NOT NULL,
        SlotID,
        VARCHAR(10),
        TotalCost Decimal,
        PRIMARY KEY (AppointmentID)
    );

CREATE TABLE Council (
    Council VARCHAR(20) NOT NULL,
    Region VARCHAR(20),
    PRIMARY KEY (Council)
);

SELECT
    PlayerID,
    CASE
        WHEN PlayerID % 2 = 0 THEN 'Even'
        ELSE 'Odd'
    END AS OddOrEven
FROM Players;