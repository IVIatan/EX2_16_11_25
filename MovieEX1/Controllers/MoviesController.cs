using Microsoft.AspNetCore.Mvc;
using MovieEX1.Models;

// For more information on enabling Web API for empty projects, visit https://go.microsoft.com/fwlink/?LinkID=397860

namespace MovieEX1.Controllers
{
    [Route("api/[controller]")]
    [ApiController]

    public class MoviesController : ControllerBase
    {
        private readonly Movie MovieModels = new Movie();

        // GET: api/<MoviesController>
        [HttpGet]
        public IActionResult Get()
        {
            return Ok(Movie.Read());
        }

        // POST api/<MoviesController>
      
        [HttpPost]
        public IActionResult Post([FromBody] Movie m)
        {
            if (m == null)
            {
                return BadRequest("No movie data received.");
            }

            bool success = m.Insert();

            if (success)
            {
                return StatusCode(StatusCodes.Status201Created, "Movie added successfully.");
              
            }

            return Conflict("A movie with the same Id already exists.");
           
        }


    }
}
