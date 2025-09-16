import { create, type UseBoundStore, type StoreApi } from 'zustand'
import { devtools, persist } from 'zustand/middleware'
import { immer } from 'zustand/middleware/immer'
import createSelectors from './createSelectors'

type MiddlewareOptions = {
    persist?: boolean | { name: string }
    devtools?: boolean
    immer?: boolean
}

export function createStore<T>(
    initializer: (set: any, get: any) => T,
    options: MiddlewareOptions = {
        persist: false,
        devtools: true,
        immer: true,
    }
) {
    let fn: any = initializer;

    if (options.immer) {
        fn = immer(fn)
    }

    if (options.devtools) {
        fn = devtools(fn)
    }

    if (options.persist) {
        const config = typeof options.persist === 'object' ? options.persist : { name: 'zustand' }
        fn = persist(fn, config)
    }

    const store: UseBoundStore<StoreApi<T>> = create<T>()(fn)
    return createSelectors(store) 
}