const getIPAddress = () => {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest()
    xhr.open('GET', 'https://api.ipify.org/?format=json', true)
    xhr.onload = function () {
      if (this.status >= 200 && this.status < 300) {
        const response = JSON.parse(this.responseText)
        resolve(response.ip)
      } else {
        reject(new Error('Unable to retrieve IP address.'))
      }
    }
    xhr.onerror = function () {
      reject(new Error('Unable to retrieve IP address.'))
    }
    xhr.send()
  })
}

export default getIPAddress
