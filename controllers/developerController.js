const db = require("../config/db");

// CREATE developer
exports.createDeveloper = (req,res) =>{
    const{
        Names,
        Sex,
        Phone,
        District,
        School,
        Trade,
        Module,
        Degree,
        Accountnumber
    } = req.body;

    const sql = `
    INSERT INTO developers
    ( Names,Sex,Phone,District,School,Trade,Module,Degree,Accountnumber)
     VALUES(?,?,?,?,?,?,?,?,?)
     `;

     db.query(
        sql,
        [Names,Sex,Phone,District,School,Trade,Module,Degree,Accountnumber],
        (err,result) => {
            if(err) return res.status(400).json(err);
        res.status(201).json({ message: "Developer added",
            id: result.insertId });
        }
     );
};

//READ all developer
exports.getDevelopersById = (req,res) => {
   db.query(
    "SELECT * FROM developers WHERE id = ?",
    [req.params.id],
    (err,result) =>{
        if(err) return res.status(400).json(err);
        res.json(result[0]);
    }
   );
};

//UPDATE developer
exports.updateDeveloper = (req,res) =>{
    const {
         Names,
        Sex,
        Phone,
        District,
        School,
        Trade,
        Module,
        Degree,
        Accountnumber 
    }= req.body;

 const sql = `
    UPDATE developers SET
    Names=?,Sex=?,Phone=?,District=?,School=?,Trade=?,Module=?,Degree=?,Accountnumber=?
     WHERE id=?
     `;

     db.query(
        sql,
        [
            Names,
            Sex,
            Phone,
            District,
            School,
            Trade,
            Module,
            Degree,
            Accountnumber,
            req.params.id
        ],
        (err) => {
            if(err) return res.status(400).json(err);
        res.json({ message: "Developer updated Successfully" });
        }
     );
};

//DELETE developer
exports.deleteDeveloper = (req,res) =>{
    db.query(
        "DELETE FROM developers WHERE id = ?",
        [req.params.id],
        (err) => {
            if(err) return res.status(400).json(err);
            res.json({ message: "Developer deleted Successfully"});
        }
    );
};

