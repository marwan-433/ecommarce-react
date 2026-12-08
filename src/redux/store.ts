import { configureStore } from '@reduxjs/toolkit'
import { count } from 'console'
import { CounterReducer } from './slices/counterSlice'


export const store=configureStore({

    reducer:{
        counter : CounterReducer
    }
})

export type RootState= ReturnType<typeof store.getState>

export type AppDispatcher= typeof store.dispatch