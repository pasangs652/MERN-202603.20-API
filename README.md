# Node with Express API

## Node.js

(NOTE: WE NEED TO GIVE EXTENSION .JS FOR ANY NODE JS FILE)

-Node js is a javascript runtime.
-Runtime: A program that runs another program.

- Run JS in local machine.
- Bilt on C++. powered by Goodle Chrome v8 engine
  -input/ output operation handling or API is good in Node.js
- used to builds: API. real time apps, micro-services

# Architectkure

- Single threated
  Non-clocking

Steps (in cmd)
Go to directory folder in CMD

- node -v = to check node version installed
- node = after entring we can write a code of javascript directly here, beolw javascript code for check:
- Write any code

  > const name= "pasang"
  > undefined
  > console.log(name)
  > pasang

- ctrl+c = to exit

Installing Node

- Choose for windows- select for LTS-long tern spport/ stable version

Architecture

- Single threaded
- Non-blocking I/O operation
- Event loop

## Node JS setup (for any task like reading file etc)- IN CMD

- npm init ( give package name{can be same}), version(same, description{any}, other all blank, author- your name, license-ISC, type-commonjs)- click yes
- npm install
- node <fileNameWithExt> (for to run code/file)
  (Note: after this we can write file system code)

# Study in NodeJS TOPICS- Core Modules

-File Sytems
-HTTP
-PATH
-URL
-OS
-EVENT

-CALLBACK/PROMISES/ASYNC-AWAIT

/_-----------------------------------------_/

## ASYNCHRONOUS PROGRAMMING

When time consuming task do not wait asyncronous programming which will run in background automatically, that type of program is called asynchronous program. And when the task is finished then whether it will be failed or succeful then at that time what we will do, this concept to handle these type is called asyncronous programming.
Asyncronous process can be handle with two types which is CALLBACK & PROMISES. ASYNC-AWAIT is same as promises & it is only writing different.

/_-----------------------------------------_/
/_-----------------------------------------_/

                                    #  EXPRESS JS

- It is Node.js API backend framework.
- Used to build API (Application Program Interface)
- It simplifies the HTTP module of node.js
- Minimalist, fast & unopinionated framework

## API

- API format- JSON (Javascript Object Notataion)
  REST API= (Representational state transfer) { API TYPE}

# Installing Express js

1. Intializing project

- npm init -y (Intializing project- it will create pacakage.json file)
- go to package.json - inside scripts (include)-
  "dev": "node server.js",
  "start": "node server.js",
- rename file "main" as server.js

2. Installing Express.js

- npm install express
  (after installing express in package.json in dependencies express version appear)
- (Note: do not push node modules to github, it is used locally)
- create .gitignore file for to stop the gitpush command to commit
- in .gitignore file include - node_modules
- create src folder (it is for project creation only) - inside source create file_server.js

  21.43
