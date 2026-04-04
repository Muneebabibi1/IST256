const express = require('express');

// exporting these express endpoints as a function that expects a mysql database connection
module.exports = function(connection) {
    const router = express.Router();

    // GET localhost:3301/conference-signups
    // returns all conference signups
    router.get("/", (request, response) => {
        const query = `
            SELECT *
            FROM conferenceSignups
        `;

        connection.query(query, (error, result) => {
            if (error) {
                return response.status(500).json({ error: error.message });
            }
            response.json(result);
        });
    });

    // GET localhost:3301/conference-signups/{id}
    // returns a specific signup
    router.get("/:id", (request, response) => {
        const query = `
            SELECT *
            FROM conferenceSignups
            WHERE id = ?
        `;

        connection.query(query, [request.params.id], (error, result) => {
            if (error) {
                return response.status(500).json({ error: error.message });
            }

            if (result.length === 0) {
                return response.status(404).json({ error: "Signup not found" });
            }

            response.json(result[0]);
        });
    });

    // POST localhost:3301/conference-signups
    // create new signup
    router.post("/", (request, response) => {
        const {
            fullName,
            email,
            conferenceId,
            participationType,
            notes
        } = request.body;

        const query = `
            INSERT INTO conferenceSignups 
            (fullName, email, conferenceId, participationType, notes)
            VALUES (?, ?, ?, ?, ?)
        `;

        connection.query(
            query,
            [fullName, email, conferenceId, participationType, notes],
            (error, result) => {
                if (error) {
                    return response.status(500).json({ error: error.message });
                }
                response.json(result);
            }
        );
    });

    // PUT localhost:3301/conference-signups/{id}
    // update signup
    router.put("/:id", (request, response) => {
        const {
            fullName,
            email,
            conferenceId,
            participationType,
            notes
        } = request.body;

        const query = `
            UPDATE conferenceSignups
            SET fullName = ?, email = ?, conferenceId = ?, participationType = ?, notes = ?
            WHERE id = ?
        `;

        connection.query(
            query,
            [fullName, email, conferenceId, participationType, notes, request.params.id],
            (error, result) => {
                if (error) {
                    return response.status(500).json({ error: error.message });
                }

                if (result.affectedRows === 0) {
                    return response.status(404).json({ error: "Signup not found" });
                }

                response.json(result);
            }
        );
    });

    // DELETE localhost:3301/conference-signups/{id}
    // delete signup
    router.delete("/:id", (request, response) => {
        const query = `
            DELETE FROM conferenceSignups
            WHERE id = ?
        `;

        connection.query(query, [request.params.id], (error, result) => {
            if (error) {
                return response.status(500).json({ error: error.message });
            }

            response.json(result);
        });
    });

    return router;
};