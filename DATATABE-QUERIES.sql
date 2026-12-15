create database spring_projects;

# BANKING APPLICATION
use spring_projects;
select * from bankaccount;
truncate table bankaccount;

drop table shipment;
select * from shipment;


#APPLICATION TRACKIG
create database application_tracking;
use application_tracking;
select * from user;
update user set role ='ADMIN' WHERE email= 'vardhan@gmail.com';

update user set account_status ='INACTIVE' WHERE user_id in (1,5,6) ;