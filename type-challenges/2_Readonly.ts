type MyReadonly<T> = {
  readonly [P in keyof T]: T[P];
};

//вторая версия о которой меня никто не просил

type DeepReadonly<T> = T extends object
  ? { readonly [P in keyof T]: DeepReadonly<T[P]> }
  : T;

import type { Equal, Expect } from "@type-challenges/utils";

type cases = [Expect<Equal<MyReadonly<Todo1>, Readonly<Todo1>>>];

interface Todo1 {
  title: string;
  description: string;
  completed: boolean;
  meta: {
    author: string;
  };
}

//мои тесты

const todo: DeepReadonly<Todo1> = {
  title: "Сдать домашку",
  description: "Вовремя",
  completed: false,
  meta: {
    author: "я",
  },
};

// @ts-expect-error
todo.title = " "; // ошибка
// @ts-expect-error
todo.meta = { author: "не я" }; // ошибка
// @ts-expect-error
todo.meta.author = "не я"; // ошибка
