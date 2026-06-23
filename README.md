# Rolebased

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 22.0.2.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.

# in this project we used API from

# https://freeprojectapi.com/api.html

same login credentials
"userName": "kim",
"password": "test123",

{
"userId": 14449,
"userName": "kim",
"emailId": "kim@gmail.com",
"fullName": "kimkim",
"role": "BankEmployee",
"createdDate": "2026-06-21T07:58:21.56",
"password": "test123",
"projectName": "BankLoan",
"refreshToken": null,
"refreshTokenExpiryTime": null
}

Behaviour Subject

1. create a behaviour subject
   logginedUser = new BehaviourSubject(null)

2. update/pass the null value

userData(user:any){
this.logginedUser.next(user)
}

3. in oninit
   userData:any

componet need to listin to the changes

this.service.logginedUser.subscribe(user:any=>{
this.userData = userData
})

4. when data update/changes

this.service.update(res.data)
