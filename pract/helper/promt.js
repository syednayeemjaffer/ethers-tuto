const prompt = require('prompt')
const schema = {
    properties:{
        privateKey:{
            message:"Enter the privateKey",
            require:true,
            hidden:true
        }
    }
}

exports.promptForKey = async() => {
    prompt.start();

    const result = await prompt.get(schema);
    return result.privateKey;
}



