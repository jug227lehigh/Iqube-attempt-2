//dave//  //This code generates synthetic data for icube construction//
//license MIT//
import faker from 'faker'
import * as fs from 'fs'

const generateData = (num) => {
  let data = []
  for (let i = 0; i < num; i++) {
    data.push({
      name: faker.name.findName(),
      age: faker.datatype.number({ min: 18, max: 80 }),
      socialMedia: {
        twitter: faker.internet.userName(),
        facebook: faker.internet.userName(),
        instagram: faker.internet.userName(),
      },
      shoppingPreference: faker.commerce.productName(),
      incomeLevel: faker.finance.amount(20000, 150000, 2, '$'),
    })
  }
  return data
}

export default generateData

const data = generateData(100)
fs.writeFileSync('data.json', JSON.stringify(data, null, 2))
console.log('Data generated and saved to data.json')
