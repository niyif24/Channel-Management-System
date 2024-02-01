const getRequestTest = (req, res) => {
    const data = {
        message: "Back-end Test Successful"
      }
  
    res.send(data);
}

module.exports = {
    getRequestTest
}