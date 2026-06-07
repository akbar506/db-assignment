CREATE DATABASE assignment;

CREATE TABLE user (
	id		varchar(9)	  	primary key,
    name	varchar(255) 	not null,
    email 	varchar(255) 	not null unique,
    age 	int 			not null,
    gender 	varchar(20) 	not null,
    degree 	varchar(100) 	not null
);