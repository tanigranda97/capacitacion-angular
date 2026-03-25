import { effect, Injectable } from '@angular/core';
import { Character } from '../interfaces/character.interface';
import { signal } from '@angular/core';

const loadFromLocalStorage = (): Character[] => {
  const characters = localStorage.getItem('characters');
  return characters ? JSON.parse(characters) : [];
}

@Injectable({
  providedIn: 'root',
})

export class DragonballService {
  /*characters = signal<Character[]>([
    {id: 1, name: 'Goku', power:9001},
    {id: 2, name: 'Vegeta', power:8000},
  ])*/

  characters = signal<Character[]>(loadFromLocalStorage());

  saveTolocalStorage = effect(() => {
    localStorage.setItem('characters', JSON.stringify(this.characters()));
    //localStorage.setItem('hola', 'hola')
  });

  addCharacter(character: Character) {
      console.log(character)

    this.characters.update(
        (list) => [...list, character]
    ); //... operador spread

  }
}
