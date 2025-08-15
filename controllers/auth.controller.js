import productData from "../Models/auth.model.js";

export const getAllProducts = async (req, res) => {
    try {
        const { company, name, sort, select } = req.query;

        const queryObject = {};

        if (company) {
            queryObject.company = company;
        }

        if (name) {
            queryObject.name = { $regex: name, $options: "i" };
        }

        // Start building query
        let apiData = productData.find(queryObject);

        let page=Number(req.query.page) || 1;
        let limit=Number(req.query.limit) || 3;

        let skip=(page-1)*limit;

        apiData=apiData.skip(skip).limit(limit);

        console.log(queryObject);

        
        // Sorting
        if (sort) {
            let sortFix = sort.split(",").join(" ");
            apiData = apiData.sort(sortFix);
        }

        // Field selection
        if (select) {
            let selectFix = select.split(",").join(" ");
            apiData = apiData.select(selectFix);
        }

        // Execute final query
        const myData = await apiData;

        res.status(200).json({ myData });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal Server Error" });
    }
};

export const getAllProductsTesting = async(req, res) => { const myData=await productData.find({}); res.status(200).json({myData}); };