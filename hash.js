class LinkedList {
  constructor(){
  }
  head = null;
  tail = null;
  temp = null;

  append(value){
    const node = new Node(value);
    if(this.head === null){
      this.head = node;
      this.tail = node;
    }
    else{
      this.tail.nextNode = node;
      this.tail = node;
    }
}

  prepend(value){
    const node = new Node(value);
    if(this.head === null){
        this.head = node;
        this.tail = node;
    }
    else{
        node.nextNode = this.head;
        this.head = node;
    }
} 

  size(){
    this.temp = this.head;
    this.counter = 0;
    while(this.temp != null){
      this.counter++;
      this.temp = this.temp.nextNode;
    }
    return this.counter;
}

  heads(){
    return this.head;
  }

  tails(){
    console.log('The tail of the list: ',this.tail.value);
  }

  at(index){
    this.temp = this.head;
    this.i = 1;
    while(this.i < index){
        this.temp = this.temp.nextNode;
        this.i++;
    }
    console.log(`Value at ${index} is: ${this.temp.value}`);
  }

  popFront(){
    if(this.head === null){
      console.log('list is empty')
      return
    }
    else{
      this.head = this.head.nextNode;
    }
  }

  pop(){
    if(this.head === null){
        console.log('list is empty')
    }
    else{
        this.temp = this.head;
        while(this.temp.nextNode != this.tail){
            this.temp = this.temp.nextNode; 
        }
        this.temp.nextNode = null;
        this.tail = this.temp;
    }
  }

  remove(node){
    if(this.head === null){
      console.log('Empty');
      return
    }
    else{
      this.temp = this.head;
      while(this.temp.nextNode != node){
        console.log("heelo", this.temp);
        console.log("node ", node);
        this.temp = this.temp.nextNode;
      }
      this.temp.nextNode = this.temp.nextNode.nextNode;
    }
  }

  contains(value){
    this.temp = this.head;
    this.ans = false;
    this.counter = 1;
    while(this.temp.nextNode != null){
        if(this.temp.value === value){ 
            this.ans = true;
            return true;
        }
        this.temp = this.temp.nextNode;
        this.counter++;
    }
    return false;
  }

  toString(){
    this.temp = this.head;
    while(this.temp != null){
        if(this.temp.nextNode != null){
            process.stdout.write('('+this.temp.value+')'+' -> ');
        }
        else{
            process.stdout.write('('+this.temp.value+')'+'-> (null)');
        }
        this.temp = this.temp.nextNode;
    }
}
}

class Node{
constructor(value = null,nextNode = null){
    this.value = value;
    this.nextNode = nextNode;
  }
}

class HashMap{
  constructor(){
  }

  capacity = 16;
  allEntries = [];
  currentloadFactor;
  link = [];

  hash(key){
    let hashCode = 0;
    const primeNumber = 31;
    for(let i = 0; i< key.length; i++){
      hashCode = (primeNumber*hashCode + key.charCodeAt(i))%this.capacity;
    }
    return hashCode;
  }

  set(key,value){
    if(this.has(key)) {
      this.remove(key);
      this.allEntries = this.allEntries.filter(item => !item.hasOwnProperty(key))
    }

    const hashCode =  this.hash(key);
    console.log(hashCode);
    const obj = {};
    obj[key] = value;
    if(!this.link[hashCode]){
      this.link[hashCode] = new LinkedList();
      this.link[hashCode].append(obj);
    }
    else{
      this.link[hashCode].append(obj);
    }
    this.allEntries.push(obj);
    console.log(this.allEntries); 
     if(this.allEntries.length > this.capacity*0.75){
      this.changeAccLoadFactor();
    }
  }

  changeAccLoadFactor(){
    const prevCapacity = this.capacity;
    this.capacity = this.capacity*2;
    console.log(this.capacity);
    const tempLink = this.link;
    this.link = [];
    this.allEntries = [];
    for(let i = 0; i < prevCapacity; i++){
      if(tempLink[i] != null){
        let temp = tempLink[i].heads();
        while(temp != null){
          this.set(Object.keys(temp.value)[0],Object.values(temp.value)[0]);
          temp = temp.nextNode;
      }
    }
    }
  }

  get(key){
    //takes one argument as a key and returns the value that is assigned to this key. 
    // If a key is not found, return null.
    const hashCode = this.hash(key);
    let temp = this.link[hashCode].heads();
    let ans = null;

    while(temp!= null){
      if(key in temp.value) {
        ans = temp.value[key];
      }
      temp = temp.nextNode;
    }
    return ans;
  }

  has(key){
    // takes a key as an argument and returns true or false
    //  based on whether or not the key is in the hash map.
    if(this.key().includes(key)) return true;
    else return false;
  }

  remove(key){
    //If the given key is in the hash map, it should remove the entry with that key 
    // and return true.
    //  If the key isn’t in the hash map, it should return false.
    if(this.has(key)){
      let hashCode = this.hash(key);
      let size = this.link[hashCode].size();
      if(size === 1){
        this.link[hashCode] = undefined;
      }
      else{
        let temp = this.link[hashCode].heads();
        let counter = 1;
        while(temp != null){
          if(key.includes(Object.keys(temp.value))){
            break;  
          }
          counter++;
          temp = temp.nextNode;
        }
        if(counter === size){
          this.link[hashCode].pop();
        }
        else if(counter === 1){
          this.link[hashCode].popFront();
        }
      }
    }
    else console.log('no such key');
  }

  length(){
    const totalEntries = this.allEntries.length;
    return totalEntries;
  }

  clear(){
    //removes all entries in the hash map.
      this.link = [];
      this.allEntries = [];
    }


  key(){
    //returns an array containing all the keys inside the hash map.
    let keyArray = [];
    for(let i = 0; i < this.link.length; i++){

      if(this.link[i] != null){
        let temp = this.link[i].heads();

        while(temp != null){
          keyArray.push(Object.keys(temp.value));
          temp = temp.nextNode;
        }
      }
    }   
    return(keyArray.flat());
  }

  values(){
    //returns an array containing all the values.
    let valueArray = [];
    for(let i = 0; i < this.link.length; i++){
      if(this.link[i] != null){
        let temp = this.link[i].heads();
        while(temp != null){
          valueArray.push(Object.values(temp.value));
          temp = temp.nextNode;
        }
      }
    }
    return valueArray.flat();
  }

  entries(){
    //returns an array that contains each key, value pair
    console.log(this.allEntries);
  }
}

const test = new HashMap();

test.set('apple', 'red');
test.set('banana', 'yellow')
test.set('carrot', 'orange')
test.set('dog', 'brown')
test.set('elephant', 'gray')
test.set('frog', 'green')
test.set('grape', 'purple')
test.set('hat', 'black')
test.set('ice cream', 'white')
test.set('jacket', 'blue')
test.set('kite', 'pink')
test.set('lion', 'golden')
test.set('moon', 'silver');
test.entries();
console.log(test.link);
console.log(test.length());
console.log(test.get('lion'));
console.log(test.has('kite'));
console.log(test.key());
test.set('moon', 'Platinum');
test.remove('apple');
test.remove('ice cream');
test.remove('lion');
test.remove('dog');
test.remove('hello');
console.log(test.values());
test.entries();
//test.clear();