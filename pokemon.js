function Pokemon(nome) {
    this.nome = nome;

    this.apresentar = function() {
        console.log("Eu sou o " + this.nome);
    }

    this.dizTipo = function() {
        console.log(this.tipo);
    }
}

function PokemonBase(nome, tipo, hp) {
    this.tipo = tipo;

    let _hp = hp;

    this.getHp = function() {
        return _hp;
    }

    this.setHp = function(valor) {
        if (typeof valor === "number") {
            _hp = valor;
        }
    }

    this.recuperarVida = function() {
        _hp += 10;
    }

    Pokemon.call(this, nome);
}

function Pikachu(nome) {
    PokemonBase.call(this, nome, "Elétrico", 100);

    this.recuperarVida = function() {
        const novoHp = this.getHp() + 15;
        this.setHp(novoHp);
    }
}

function Charmander(nome) {
    PokemonBase.call(this, nome, "Fogo", 120);

    this.recuperarVida = function() {
        const novoHp = this.getHp() + 20;
        this.setHp(novoHp);
    }
}

// Instâncias
const pokemon1 = new PokemonBase("Bulbasaur", "Planta", 110);
const pokemon2 = new Pikachu("Pikachu");
const pokemon3 = new Charmander("Charmander");

// Testes
pokemon1.recuperarVida();
console.log(pokemon1.getHp());

pokemon2.recuperarVida();
console.log(pokemon2.getHp());

pokemon3.recuperarVida();
console.log(pokemon3.getHp());

pokemon1.apresentar();
pokemon2.apresentar();
pokemon3.apresentar();

pokemon1.dizTipo();
pokemon2.dizTipo();
pokemon3.dizTipo();