--- Shopping Cart Database Example ---
CREATE TABLE
    customer (
        customer_id INT PRIMARY KEY,
        name VARCHAR(50) NOT NULL UNIQUE,
        address VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL UNIQUE,
        phone VARCHAR(10),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

CREATE TABLE
    product (
        product_id INT,
        name VARCHAR(50) NOT NULL UNIQUE,
        price NUMERIC(8, 2),
        description VARCHAR(255),
        PRIMARY KEY (product_id)
    );

CREATE TABLE
    cart_order (
        order_id INT,
        customer_id INT,
        product_id INT,
        quantity INT,
        order_date DATE,
        PRIMARY KEY (order_id),
        FOREIGN KEY (customer_id) REFERENCES customer (customer_id),
        FOREIGN KEY (product_id) REFERENCES product (product_id)
    );

SELECT * FROM learning_db.customer;
SELECT * FROM learning_db.product;
SELECT * FROM learning_db.cart_order;

--- Composit Key ---

CREATE TABLE Enrollment (
    StudentID INT NOT NULL,
    CourseID INT NOT NULL,
    EnrollmentDate DATE,
    PRIMARY KEY (StudentID, CourseID)
);

CREATE TABLE Enrollment (
    StudentID INT NOT NULL,
    CourseID INT NOT NULL,
    EnrollmentDate DATE,

    CONSTRAINT PK_Enrollment
    PRIMARY KEY (StudentID, CourseID)
);
