const books = require("../model/bookModel");

exports.addBookController = async (req, res) => {

    const { title,author, description, price, dprice, imageurl   } = req.body

    console.log(title,author, description, price, dprice, imageurl);

    const email = req.payload
    console.log(email);

    try {
        const existingBook = await books.findOne({ title, userMail: email })
        if (existingBook) {
            res.status(401).json('you have already added the product')
        }
        else {
            const newBook = new books({
                title,author, description, price, dprice, imageurl, userMail: email

            })
            await newBook.save()
            res.status(200).json(newBook)
        }

    } catch (error) {
        res.status(500).json(error)

    }
}

exports.getBookController = async (req, res) => {
    const email = req.payload; 

    try {
        const userBooks = await books.find({ userMail: email });
        res.status(200).json(userBooks);
    } catch (error) {
        res.status(500).json("Failed to fetch products");
    }
};


