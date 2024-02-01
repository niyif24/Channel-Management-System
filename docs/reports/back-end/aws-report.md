# Back-end AWS Report

- Author: Jia Chau
- Date written: 1 February 2024

## Technologies used
The back-end framework for this project is predominantly implemented on Amazon Web Services (AWS), utilizing Amazon Elastic Compute Cloud (Amazon EC2) as the web server and Amazon Relational Database Service (Amazon RDS) for database hosting.

### EC2

Part of the AWS Free Tier, the AWS EC2 instance offers 12-months free usage following the initial sign-up date to AWS. This includes 750 hours per month of Linux, t2.micro/t3.micro instance usage. When the 12-month free usage term expires, a pay-as-you-go service rates apply. The EC2 instance of this project is registered under Jia Chau's account.

#### EC2 Configuration
| Components | Information |
|----------|----------|
| Static IP | 13.53.104.44 |
| Username | ubuntu |
| Password | ******* |

#### Ubuntu server via SSH
Open Putty --> Connection --> SSH --> Auth --> Credentials --> Browse private key file --> Attach .ppk

### RDS

Also part of the AWS Free Tier, the AWS RDS offers 12-months free usage, up to 750 hours of Amazon RDS Single-AZ db.t2.micro, db.t3.micro, and db.t4g.micro instances usage for running MySQL, PostgreSQL, or MariaDB. It provides up to 20GB of general purpose SSD database storage.

#### RDS Configuration
| Components | Information |
|----------|----------|
| Database | MariaDB |
| Port | 3306 |
| Endpoint | your-database-host|
| Username | admin |
| Password | ******* |

It is worth noting that toth EC2 and RDS are not accessible when connected to the eduroam network. 

### PM2 as a service

PM2 is a used as a process manager for React.js and Node.js applications. Our project uses it as a tool to run servers continuously in the background. It allows starting and stopping services easily.

E.g. 
```bash
pm2 list
pm2 start --name <app name> npm -- start
pm2 stop <process_name>
```


