const { rollback } = require("../config/db")

- Connect to db
- Get currentTime

- func for task (i.e get guests)
    - var sql
    - do sql query
        - if response error code 500 return error msg
        - else res.status(500) set HTTP status as 500 for success

- func for task (i.e create guest)
    - try statement
        - let { attr_1, attr_2, ... , attr_n}
        - let attr = type (if want to alter value manually)

        - const newList (if needed i.e guest IDs)
        - await query('START TRANSACTION') to begin sql transaction

        - try statement
            - for loop length of size of attribute list i.e guestID.length
                - break attr into single vars const { roomId, checkInDate, checkOutDate }
                  = rooms[i];
                - var getGuestAge =
                    "SELECT age FROM guest WHERE guest_id = 1";
                  const guestResult = await query(getGuestAge, [guestId]);  
                  
                - if statement if guestResult.length is 0
                    - throw error
        
        - commit sql transaction `await query('COMMIT');`
        - response status sucessful
        
    - catch(error)
        - await query rollback
        - throw error
        - specify error message
