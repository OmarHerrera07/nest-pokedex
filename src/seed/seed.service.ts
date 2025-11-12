import { Injectable } from '@nestjs/common';
import { CreateSeedDto } from './dto/create-seed.dto';
import { UpdateSeedDto } from './dto/update-seed.dto';
import axios, { AxiosInstance } from 'axios';
import { PokeResponse } from './interfaces/poke-response.interface';
import { PokemonService } from 'src/pokemon/pokemon.service';
import { InjectModel } from '@nestjs/mongoose';
import { Pokemon } from 'src/pokemon/entities/pokemon.entity';
import { Model } from 'mongoose';
import { AxiosAdapater } from 'src/common/adapter/axios.adapter';

@Injectable()
export class SeedService {

  
  constructor(
    @InjectModel(Pokemon.name)
    private readonly pokemonModel: Model<Pokemon>, 
    private readonly http: AxiosAdapater
  ) { }


  async excuteSeed() {

    await this.pokemonModel.deleteMany({});

    const data = await this.http.get<PokeResponse>('https://pokeapi.co/api/v2/pokemon?limit=650');

    const pokemonToInsert  : {name: string, no: number } [] = [];

    data.results.forEach(({ name, url }) => {
      const segments = url.split('/');
      const no = +segments[segments.length - 2]

      console.log({ name, no });

      pokemonToInsert.push({ name, no })
      
    });

    await this.pokemonModel.insertMany(pokemonToInsert);

    return 'Seed executed';
    // await this.pokemonModel.deleteMany({});

    // const { data } = await this.axios.get<PokeResponse>('https://pokeapi.co/api/v2/pokemon?limit=10');

    // const insertPromisesArray: Promise<any>[] = [];


    // data.results.forEach(({ name, url }) => {
    //   const segments = url.split('/');
    //   const no = +segments[segments.length - 2]

    //   console.log({ name, no });

    //   insertPromisesArray.push(
    //     this.pokemonModel.create({ name, no })
    //   );
    // })

    // await Promise.all(insertPromisesArray);

    // return 'Seed executed';
  }
}
