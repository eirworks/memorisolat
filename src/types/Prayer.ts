export type Prayer = {
  name: String
  isObligatory: Boolean
  rakaat: Number
  isOdd?: Boolean
  prayerBefore?: Prayer
  prayerAfter?: Prayer
  preset?: Array<Number>
  midTahiyat?: Boolean
}
