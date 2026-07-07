import * as service from '../service/forumService.js'

export const addPost = async (req, res) => {
    const post = await service.addPost(req.body, req.params.user);
    if (post) return res.status(201).json(post);
}

export const findPostById = async (req, res) => {
    const post = await service.findPostById(req.params.id);
    if (post) {
        return res.status(200).json(post);
    } else {
        return res.status(404).send('Not Found');
    }
};

export const addLike = async (req, res) => {
    const success = await service.addLike(req.params.id);
    if (success) {
        return res.sendStatus(204);
    } else {
        return res.status(404).send('Not Found');
    }
};

export const findPostByAuthor = async (req, res) => {
    const posts = await service.findPostByAuthor(req.params.user);
    if (posts) {
        return res.status(200).json(posts);
    }
};

export const addComment = async (req, res) => {
    const post = await service.addComment(req.params.id, req.params.commenter, req.body.message);
    if (post) {
        return res.status(200).json(post);
    } else {
        return res.status(404).send('Not Found');
    }
};

export const deletePost = async (req, res) => {
    try {
        const post = await service.deletePost(req.params.id);
        return res.json(post);
    } catch (e) {
        return res.status(404).json({
            "timestamp": new Date().toISOString(),
            "status": 404,
            "error": "Not Found",
            "message": e.message,
            "path": req.path
        });
    }
};

export const findPostsByTags = async (req, res) => {
    let values = req.query.values;
    if (Array.isArray(req.query.values)) {
        values = req.query.values.join(',');
    }
    const posts = await service.findPostsByTags(values);
    if (posts) {
        return res.status(200).json(posts);
    }
};

export const findPostByPeriod = async (req, res) => {
    const {startDate, endDate} = req.query;
    const posts = await service.findPostByPeriod(startDate, endDate);
    if (posts) {
        return res.status(200).json(posts);
    }
};

export const updatePost = async (req, res) => {
    const post = await service.updatePost(req.params.id, req.body);
    if (post) {
        return res.status(200).json(post);
    } else {
        return res.status(404).send('Not Found');
    }
};