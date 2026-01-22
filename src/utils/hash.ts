import bycrypt from 'bcryptjs'

export const hashPassword = (password: string) => bycrypt.hash(password, 10)

export const comparePassword = (password: string, hash: string) =>
  bycrypt.compare(password, hash)
