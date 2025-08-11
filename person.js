class Person{
    constructor(name) {
        this.name = name;
    }
    sayMyName() {
        console.log(`Oi, meu nome é ${this.name}`);
    }
}

module.exports = {
    Person,
};