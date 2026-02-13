const { createStore } = require('redux')
//const createStore = redux.createStore

const BUY_CAKE  = 'BUY_CAKE'

function buyCake() {
    return {
        type:BUY_CAKE,
        info:'First redux action'
    }
}

// (previousState, action) 

const initialState = {
    numOfCakes: 10
}

const reducer = (state = initialState, action) => {
    switch(action.type) {
        case BUY_CAKE: return {
            ...state,
            numOfCakes: state.numOfCakes - 1
        }

        default: return state
    }
}

// Store (YES, still valid)
const store = createStore(reducer)
console.log('Initial state', store.getState())

// Subscribe
const unsubscribe = store.subscribe(() => console.log('Updated state',store.getState()))

// Dispatch actions
store.dispatch(buyCake())
store.dispatch(buyCake())
store.dispatch(buyCake())

unsubscribe();