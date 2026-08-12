// CREATEELEMENT()

let h1Tag=document.createElement("h1")
let pTag=document.createElement("p")
let btnTag=document.createElement("button")


h1Tag.innerText="heading";
pTag.innerText="this is paragraph tag";
btnTag.innerText="click"

console.log(h1Tag,pTag,btnTag);

// 1. append     ...........adds the element in last of body tag.
document.body.append(h1Tag,pTag,btnTag);

// 2. prepend    ...........adds the element at starting of body.

document.body.prepend(h1Tag,pTag,btnTag);

// 3. remove()

// h1Tag.remove()
// btnTag.remove();

//DOM TRAVERSING

// 1. parentElement
console.log(h1Tag.parentElement);
console.log(document.body.parentElement);

// 2. children
console.log(document.body.children);

// 3. firstElementchild
console.log(document.body.firstElementChild);

// 4. lastelementchild

console.log(document.body.lastElementChild);

// 5. previousElementSibling
console.log(pTag.previousElementSibling)

// 6. nextElementSibling
console.log(pTag.nextElementSibling)