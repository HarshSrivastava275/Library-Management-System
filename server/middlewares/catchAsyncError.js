export const catchAsyncError = (theFnction) =>{
    return (req, res, next) =>{
        Promise.resolve(theFnction(req, res, next)).catch(next);
    };
};