---
title: "Object-Oriented Programming cheat sheet"
description: "Object-Oriented Programming cheat sheet: Classes, inheritance, polymorphism, interfaces, exceptions and collections."
sidebar: {"label":"Cheat sheet","order":4}
head: [{"tag":"style","content":"html:root{--hue:165}"}]
---

<nav class="doc-tabs" aria-label="Object-Oriented Programming documents" data-pagefind-ignore><a href="/oop/handbook/">Handbook</a><a href="/oop/interview/">Interview</a><a href="/oop/visual/">Visual guide</a><a href="/oop/cheatsheet/" aria-current="true">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Java 25, with Python and C++</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Object_Oriented_Programming_Revision_Cheat_Sheet.pdf">Cheat sheet PDF</a></p>

Everything on a few pages for the night before.

Use this the day before an interview or exam. Numbers in brackets are chapters, for when you need the full explanation.

## Foundations

### Java platform and memory (1, 2)

| Term | One line |
|---|---|
| Class, object | Blueprint, real thing with state, behaviour and identity |
| JDK, JRE, JVM | Tools to develop, parts to run, the machine that executes bytecode |
| Bytecode | `.class` file; the same on every platform |
| JIT | Compiles hot bytecode to machine code at run time |
| Stack | One per thread: method frames, local variables |
| Heap | Shared: objects and arrays |
| Reference | Variable that leads to an object; may be `null` |
| Pass by value | Java always copies the value, also for references |
| Garbage collector | Removes unreachable objects at a time it chooses |

| More on objects | One line |
|---|---|
| Procedural, object-oriented | Functions with separate data, or data and methods together |
| Write once, run anywhere | Bytecode is portable, the JVM is not |
| State, identity, behaviour | Values, which object it is, methods |
| Parameter, return value | What goes in, what comes back |
| `new` | Heap memory, default values, constructor, reference |
| Anonymous object | `new Pen().write();` usable once |
| Predefined, user-defined class | From the library, or written by you |
| `finalize()` | Deprecated; use try-with-resources |

| Naming | Style |
|---|---|
| Class, interface, enum | `BankAccount` |
| Method, variable | `getTotal()`, `totalMarks` |
| Constant | `MAX_SPEED` |
| Package | `com.example.billing` |

### Constructors, static, final (3, 4)

| Rule | Detail |
|---|---|
| Constructor | Class name, no return type; can be overloaded, not overridden |
| Default constructor | Added by the compiler only if the class has none |
| `this` | Current object |
| `this(...)`, `super(...)` | Call another constructor: same class, parent |
| Order for a new object | Static blocks once (parent first), then for each class, parent first: fields and instance blocks, then the constructor |
| `static` | Belongs to the class; has no `this` |
| `final` variable, method, class | Assigned once, not overridden, not extended |
| Final reference | The variable is fixed; the object may still change |
| Singleton | Private constructor, one instance, static access; an enum is the safest |

| Kind of constructor | Purpose |
|---|---|
| Default, no-argument | Values 0, null, false, or your own defaults |
| Parameterised | Values from the caller |
| Copy | Takes an object of the same class and copies its values |
| Private | Nobody outside can create objects |

| Static block | Instance block |
|---|---|
| Once, when the class is initialised | For each object, before the constructor body |
| Static members only | Static and instance members |

| Also remember | Detail |
|---|---|
| Overloaded constructors | Number, types or order must differ, not the modifier |
| Chaining rule | `this(...)` or `super(...)` comes first; relaxed in Java 25 |
| Static variable | One copy for the class |
| Static method | Hidden, not overridden |
| `main` is static | Called before any object exists |
| Static nested class | Needs no outer object |
| Blank `final` field | Assigned once in every constructor |
| Thread-safe singleton | Enum, holder class, or `volatile` with double check |

## The four pillars

### One line each (5 to 9)

| Pillar | Question it answers | Java tools |
|---|---|---|
| Encapsulation | Who may touch the data? | `private`, methods with checks |
| Inheritance | What is it a kind of? | `extends`, `super` |
| Polymorphism | Which version runs? | overloading, overriding |
| Abstraction | What does it do, without how? | `abstract`, `interface` |

### Access modifiers (5)

| Modifier | Class | Package | Subclass elsewhere | World |
|---|---|---|---|---|
| `private` | yes | no | no | no |
| default | yes | yes | no | no |
| `protected` | yes | yes | yes, through inheritance | no |
| `public` | yes | yes | yes | yes |

| Package and encapsulation | Remember |
|---|---|
| Getter, setter | Validate in the setter; return copies of mutable objects |
| Encapsulation, abstraction | Protects the data, hides the how |
| Package | Namespace and access boundary; `package` is the first statement |
| `import p.*` | Not the sub-packages; `java.lang` is automatic |
| Static import | Use a static member without its class name |
| Protected trap | In another package only through the subclass's own type |

### Inheritance and super (6)

| Topic | Remember |
|---|---|
| is-a, has-a | `extends`, or a field |
| Inherited | Public, protected, and default in the same package |
| Not inherited | Constructors; private members are not accessible |
| Parent reference, child object | Only the parent's list of methods; the child's version runs |
| `super.x`, `super.m()`, `super(...)` | Parent's field, method, constructor |
| Hidden `super()` | Added by the compiler; fails if the parent has no no-argument constructor |
| Wrong tool when | The child cannot do everything the parent promises |

### Overloading and overriding (7)

| | Overloading | Overriding |
|---|---|---|
| Where | Usually the same class | Subclass |
| Parameters | Must differ | Same |
| Return type | Free | Same or covariant |
| Access | Free | Not narrower |
| Decided | Compile time | Run time, by the object |
| `static`, `private`, `final` | Can be overloaded | Cannot be overridden |

| Member | Chosen by |
|---|---|
| Instance method | the **object** |
| Field | the **reference type** |
| Static method | the **reference type** (hiding) |
| Overloaded version | the **declared types** of the arguments |

| Topic | Remember |
|---|---|
| Type promotion | byte, short, int, long, float, double; char to int |
| Order of choice | Exact or promoted, then boxing, then varargs |
| Varargs `int... n` | An array inside; one only, and last |
| Dynamic dispatch | The object's class decides at run time |
| `@Override` | Compiler checks that something is overridden |
| Covariant return | A subtype of the parent's return type |
| Upcast, downcast | Automatic; needs a cast and `instanceof`, else ClassCastException |

### Abstract class and interface (8, 9)

| | Abstract class | Interface |
|---|---|---|
| How many | One | Many |
| Fields | Any | `public static final` only |
| Constructor | Yes | No |
| Methods | Any | Abstract, `default`, `static`, `private` |
| Choose it for | Shared state and code | A capability or contract |

| Inheritance type | In Java |
|---|---|
| Single, multilevel, hierarchical | Yes, with classes |
| Multiple, hybrid | Only with interfaces |

| Topic | Remember |
|---|---|
| Abstract method | No body; the class must then be abstract |
| Constructor of an abstract class | Runs through the subclass's `super()` |
| Never together with `abstract` | `final`, `static`, `private` for methods |
| Template method | Parent fixes the steps, children fill them in |
| Interface field | `public static final`, needs a value at once |
| Same abstract method in two interfaces | One implementation serves both |
| Program to an interface | `List<String> x = new ArrayList<>()` |
| Interface extends interfaces | Yes, several |

| Interface method | Since | Inherited |
|---|---|---|
| abstract | 1.0 | yes |
| `default` | 8 | yes, can be overridden |
| `static` | 8 | no, call it on the interface |
| `private`, `private static` | 9 | no, helper inside |

| Type of interface | Abstract methods | Example |
|---|---|---|
| Normal | two or more | `List` |
| Functional | exactly one | `Runnable` |
| Marker | none | `Serializable` |
| Nested | inside another type | `Map.Entry` |
| Sealed | only listed implementers | `permits Circle, Square` |

## Deeper Java

### Object class and copies (10)

| Rule | Remember |
|---|---|
| `==`, `equals` | Same object, same meaning |
| Contract | Equal objects must have equal hash codes |
| Shallow copy | Inner objects shared |
| Deep copy | Inner objects copied too |
| Immutable class | `final` class, private final fields, no setters, defensive copies |
| Integer cache | -128 to 127, so compare with `equals` |

| Topic | Remember |
|---|---|
| Methods of `Object` | `toString`, `equals`, `hashCode`, `getClass`, `clone`, `wait`, `notify` |
| `clone()` | Needs `Cloneable`; no constructor runs; a copy constructor is better |
| Wrapper, autoboxing | `int` to `Integer` automatically; unboxing null fails |
| Record | Generates `equals`, `hashCode`, `toString` |

### Special types (11)

| Term | One line |
|---|---|
| Static nested, inner class | Independent, bound to an outer object |
| Anonymous class | Declared and created in one expression |
| Enum | Fixed set of objects; private constructor; compare with `==` |
| Annotation | Metadata, read by the compiler or a framework |
| Functional interface | Exactly one abstract method |
| Lambda | Short form of its implementation; captures effectively final locals |

| Topic | Remember |
|---|---|
| Inner class object | `car.new Engine()` |
| Local class | Declared inside a method |
| Enum methods | `values()`, `valueOf()`, `ordinal()`, `name()` |
| Enum in `if`, `switch` | `==`, and `case RED:` without the type name |
| Enum with data | Fields, constructors, even abstract methods |
| `EnumMap`, `EnumSet` | Fast collections for enum keys |
| Annotation kinds | Marker, single value, several elements |
| Retention | `SOURCE`, `CLASS` (default), `RUNTIME` |
| Lambda with `return` | Needed only with braces |
| `this` in a lambda | The surrounding object |
| Method reference | `String::length`, `System.out::println` |
| Stream | Source, lazy steps, one terminal step |

| Built-in interface | Shape |
|---|---|
| `Consumer`, `Supplier` | takes one, gives one |
| `Function`, `Predicate` | transforms, tests |

### Arrays and strings (12)

| | String | StringBuilder | StringBuffer |
|---|---|---|---|
| Mutable | No | Yes | Yes |
| Thread safe | Yes | No | Yes |

| Trap | Truth |
|---|---|
| `new Student[5]` | Five nulls, no students |
| `"a" == "a"` | True: string pool |
| `new String("a") == "a"` | False |
| `s.concat("x")` alone | Changes nothing |

| Topic | Remember |
|---|---|
| Array | Fixed size, one type, index from 0, `length` without brackets |
| Jagged array | `new int[3][]`: each row has its own size |
| Drawbacks | Fixed size, costly insert and delete |
| String pool | Equal literals share one object |
| Why immutable | Pool, security, threads, cached hash |
| Empty StringBuffer | Capacity 16; with text 16 plus its length |

## Robust programs

### Exceptions (13)

| | Checked | Unchecked |
|---|---|---|
| Compiler forces handling | Yes | No |
| Extends | `Exception` | `RuntimeException`, `Error` |
| Examples | `IOException`, `SQLException` | `NullPointerException`, `ArithmeticException` |

| Pair | Difference |
|---|---|
| `throw`, `throws` | Raise one object, declare possible types |
| Exception, Error | Recoverable, usually not |
| `final`, `finally`, `finalize` | Modifier, clean-up block, deprecated method |
| Catch order | Specific first, general last |

| Topic | Remember |
|---|---|
| Exception | Unexpected event that breaks the normal flow |
| `try` | Only the risky lines |
| No matching `catch` | `finally` runs, then the exception goes to the caller |
| Multi-catch | One `catch` for several unrelated types, separated by a vertical bar |
| try-with-resources | Closes every `AutoCloseable`, in reverse order |
| Nested try | Inner problem first inside, else outside |
| Propagation | Up the callers until someone catches it |
| Custom exception | Extend `Exception` or `RuntimeException`; pass message and cause |
| NumberFormatException | `Integer.parseInt("abc")` |

### Generics and collections (14)

| Need | Use | Cost |
|---|---|---|
| Default list | `ArrayList` | get O(1) |
| Queue or stack | `ArrayDeque` | O(1) |
| Unique | `HashSet` | O(1) average |
| Sorted | `TreeSet`, `TreeMap` | O(log n) |
| Key and value | `HashMap` | O(1) average |
| Shared by threads | `ConcurrentHashMap` | O(1) average |

| Term | One line |
|---|---|
| Erasure | Type arguments do not exist at run time |
| PECS | Producer extends, consumer super |
| `Comparable`, `Comparator` | One natural order inside, many orders outside |

| Topic | Remember |
|---|---|
| Why generics | Errors at compile time, no casts |
| Generic class | `class Box<T>`; no `new T[]`, no static `T` |
| Bounds | `<T extends Number>`; `List<Integer>` is not a `List<Number>` |
| Collection, Map | List, Set, Queue; Map stands apart |
| `LinkedList` | Changes at the ends, slow index access |
| `Vector` | Synchronized, doubles when full, old |
| HashMap | `hashCode` gives the bucket, `equals` the key; load factor 0.75 |
| Fail-fast | Changing a list in a for-each: ConcurrentModificationException; use `removeIf` |

### Files and threads (15, 16)

| Term | One line |
|---|---|
| Byte stream, character stream | Any file, text with an encoding |
| End of data | `read()` gives -1, `readLine()` gives null |
| `transient` | Field is not serialized |
| `start()`, `run()` | New thread, ordinary call |
| `sleep`, `wait` | Keeps the lock, releases the lock |
| `join` | Wait until that thread ends |
| `synchronized` | One thread at a time for each lock |
| `static synchronized` | Lock on the `Class` object |
| `volatile` | Visibility, not atomicity |
| `stop`, `suspend`, `resume` | Removed; use `interrupt()` |

| More on files | Remember |
|---|---|
| `new File(...)` | Only a path; `createNewFile()` makes the file |
| File information | `exists()`, `length()`, `canRead()`, `getAbsolutePath()` |
| Rename | `renameTo` gives true or false; `Files.move` gives a reason |
| Writers | `FileWriter`, `BufferedWriter`, `PrintWriter` |
| Copy | Loop until -1, or `Files.copy` |
| `Path`, `Files` | The modern way |
| Serialization | Object to bytes; needs `Serializable` |

| More on threads | Remember |
|---|---|
| Multitasking, multithreading | Several programs, several paths in one program |
| Create | `Runnable` passed to a `Thread`; or extend `Thread` |
| Life cycle | New, Runnable, Blocked, Waiting, Timed waiting, Terminated |
| Start twice | IllegalThreadStateException |
| `yield` | A hint only |
| `interrupt()` | Request; a sleeping thread gets InterruptedException |
| Priority | 1 to 10, default 5; only a hint |
| Daemon | Does not keep the JVM alive |
| Race condition | Result depends on timing |
| Synchronized block | Lock only the critical lines |
| Deadlock | Two locks in opposite order; always take them in one order |
| Modern tools | `ExecutorService`, `AtomicInteger`, `ConcurrentHashMap`, virtual threads |

## Design

### Relations and SOLID (17)

| Relation | Phrase | Part survives? |
|---|---|---|
| Association | uses | yes |
| Aggregation | has a | yes |
| Composition | is made of | no |
| Inheritance | is a | not applicable |

| Letter | Rule |
|---|---|
| S: single responsibility | One reason to change |
| O: open/closed | Extend without editing |
| L: Liskov substitution | A child can replace its parent |
| I: interface segregation | Small interfaces |
| D: dependency inversion | Depend on abstractions |

| Topic | Remember |
|---|---|
| Composition over inheritance | Hold a part and delegate; can change at run time |
| Coupling, cohesion | Low between classes, high inside one |
| Factory | One place that decides which class to create |
| Strategy | Exchangeable algorithm behind an interface |
| Observer | One event, many listeners |
| Design question | Clarify, nouns to classes, relations, interfaces, walk through a case |

### Java, Python, C++ (18)

| | Java | Python | C++ |
|---|---|---|---|
| Private | enforced | convention | enforced |
| Overriding | default | default | `virtual` |
| Overloading | yes | no | yes |
| Diamond | interfaces only | MRO | virtual inheritance |
| Clean-up | GC, try-with-resources | reference count, `with` | RAII |

| Topic | Python | C++ |
|---|---|---|
| Constructor, current object | `__init__`, `self` | class name, `this` pointer |
| Abstract type | `ABC` with `@abstractmethod` | pure virtual `= 0` |
| Object lives | always on the heap | stack or heap |
| Destructor | `__del__`, avoid | `~Name()`; virtual in a base class |
| Operators | dunder methods such as `__add__` | `operator+` |
| Special | duck typing | friend, templates, private inheritance |

## Ten traps in one place

| Statement | Right answer |
|---|---|
| Java passes objects by reference | No: the reference is passed by value |
| Constructors are inherited | No |
| An abstract class cannot have a constructor | It can; subclasses call it |
| Static methods can be overridden | No, they are hidden |
| Fields are polymorphic | No |
| A `final` list cannot change | Its content can |
| Interfaces have only abstract methods | Not since Java 8 |
| Enums cannot have abstract methods | They can |
| `finally` always runs | Not after `System.exit()` |
| High priority means first | Only a hint |

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [OOP in Java (Hindi)](https://www.youtube.com/playlist?list=PLqleLpAMfxGCbdaJ6SoExDfHrTfRDeWeG) by Learn Coding, [Object Oriented Programming](https://www.youtube.com/playlist?list=PL9gnSGHSqcno1G3XjUbwzXHL8_EttOuKk) by Kunal Kushwaha, and [Java tutorial](https://www.youtube.com/playlist?list=PLsyeobzWxl7oa1WO9n4cP3OY9nOtUcZIg) by Telusko, with corrections and additions.

</div>
