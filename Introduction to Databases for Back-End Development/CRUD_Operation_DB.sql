CREATE TABLE
    students (
        id int not null,
        username CHAR(9),
        fullName VARCHAR(100),
        email VARCHAR(255)
    );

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