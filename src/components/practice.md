React does not render 'false' ,'null', 'undefined' ,or 'Nan' in the DOM. These values, when used in JSX ,will result in nothing being displayed.

However, '0' and empty strings (`""`) are expections:

-** `0` ** is rendered in the DOM because it is considered a valid React node. This means that if `0` is the result of an expession , it will appear in your UI.
-**Emoty Strings ** (`""`) are also considered valid outputs and are rendered as well.

## IMPORT EXPORT
Default Export : A file can have only one default export.
Default Import : When importing a default export . you can name the import whatever you like.

Named Export:
Afile can have multiple named exports.
Each named export must be explicitly exported.

Named Import:
When importing named exports, the import nmes must match the export names exactly.
Named imports must be enclosed in curly braces.

# INLINE CSS IN REACT
Inline styles are applied directly to HTMl elements via the style attribue . This approach uses javscript objects to define the CSS properties and values.

# 1. JAVASCRIPT object syntax

Inline styles in React are specified using javascript objects. property names are written in camelCase instead of the traditional CSS kebab-Case.

const style = {
    backgroundColor : 'blue',
    fontsize: '16px,
};

# 2. UNITS

For most numeric values , you need to specify units as a string (e.g. '16px' ). Some properties , like zIndex, can take numeric values directly.

const style = {
    padding : '10px',
    zIndex:1,
};

# 3. PERFORMANCE Considerations
Defining inline styles directly within the JSX can lead to performance issues because a new object is created on every render. 
To avoid this , define styles outside of the render method or as constants.

const buttonstyle = {
    backgroungColor: 'blue',
    color : 'white',
};

# CSS Conditional styling in React js

You can ues ternary operators to add coditional stylings to your CSS.

# Applying padding in tailwind
here are both approaches

# 1. Extended spacing Scale:
If you have extended the spacing scale , you can use the custom classes:
<div class= "py-32 px-12"> Content</div>

# 2. Arbitrary values :
You can use arbitrary values dircetly;

<div class="py-[3.2rem] px-[1.2rem] ">Content</div>

# Why React

- It's because those are normal variables and React.js doesn't know that it's going to be changed.
- And that react should respond or update DOM beased on that.
- Those values are already rendered on DOM , there is no way they will be re-rendered.
- For that React.js provides a function called "useState"
- This type of function which starts with "use" is called hook.
- This is a special function which has some features provided by react.js
- we will learn about other hooks in future.
- syntax  : const [count,setCount] = useState(0)


# Virtual DOM
The virtual DOM (VDOM) is a programming concept where an ideal , or "virtual" , representation of UI is kept in memory and synced with the "real" DOM by a library such as RecatDOM.  This process is called reconcilation.

# The Diffing Algorithm
Diffing short for Differences Algorithm is used to differentiate the DOm Tree for efficient updates.


# Title  (TODO List)
- creating a simple Todo List in React with Best Practices

# Overview 
In this video, we'll start with the basics of building a simple Todo List in React. we'll focus on setting up the project, creating components ,and managing state effectively.

# what we will Do Today
- set up the React project
- Create the main `Todo` component
- Build the `TodoForm` component for adding tasks.
- Use the `useState` hook to manage the lists of tasks.
- Implement basic form validation to ensure tasks are not empty.
- Discuss best practices for component structure and state management.

# Important points to keep in mind
- Ensure your component structure is clean and maintainable.
- Use contolled components for form inputs to handle state correctly.
- Keep functions simple and focused on a single task.