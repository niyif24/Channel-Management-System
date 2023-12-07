const getRequestTest = (req, res) => {
    const data = {
        message: "Test Successful"
      }
  
    res.send(data);
}

module.exports = {
    getRequestTest
}