/*bramos15@georgefox.edu
Final Project 
2017-04-24
*/
function query() {
    var url = "https://www.googleapis.com/books/v1/volumes?";
   var specific = $("#bookname").val();
	var specific2 = $("#authornameinput").val();
    if (specific.length > 0){
        $("#results").empty();
        $.getJSON(url,
            {
                q: specific 
            }
        ).done(function(data) {
            $("#rawData").val(JSON.stringify(data.items));
            $("<table>").attr("id", "resultsTable").appendTo("#results");
            $.each(data.items, function(i, book) {
                var imageInfo = "(no image)";
                if (book.volumeInfo.hasOwnProperty("imageLinks") && book.volumeInfo.imageLinks.hasOwnProperty("thumbnail"))
                	{
                		imageInfo = $("<img>").attr("src", book.volumeInfo.imageLinks.thumbnail);
                		
                	}
                var descriptionInfo = "(no description)";
                if (book.volumeInfo.hasOwnProperty("description"))
                {
                	descriptionInfo = book.volumeInfo.description;
                }
                var ratingsInfo = "(no ratings)";
                if (book.volumeInfo.hasOwnProperty("averageRating"))
                {
                	ratingsInfo = book.volumeInfo.averageRating;
                }
                $("<tr>").append(
                    $("<td>").html(
                        $("<a>").attr("href", book.volumeInfo.infoLink).html(book.volumeInfo.title)
                    ),
                    $("<td>").html(
                    	imageInfo
                    ).append("<br />" + "Ratings: " +ratingsInfo),
                    $("<td>").html(
                    	descriptionInfo
                    )
                ).appendTo("#resultsTable");
            })
        });
    }
       else if (specific2.length > 0){
        $("#results").empty();
        $.getJSON(url,
            {
                q: specific2 
            }
        ).done(function(data) {
            $("#rawData").val(JSON.stringify(data.items));
            $("<table>").attr("id", "resultsTable").appendTo("#results");
            $.each(data.items, function(i, book) {
                var imageInfo = "(no image)";
                if (book.volumeInfo.hasOwnProperty("imageLinks") && book.volumeInfo.imageLinks.hasOwnProperty("thumbnail"))
                	{
                		imageInfo = $("<img>").attr("src", book.volumeInfo.imageLinks.thumbnail);
                		
                	}
                var descriptionInfo = "(no description)";
                if (book.volumeInfo.hasOwnProperty("description"))
                {
                	descriptionInfo = book.volumeInfo.description;
                }
                var ratingsInfo = "(no ratings)";
                if (book.volumeInfo.hasOwnProperty("averageRating"))
                {
                	ratingsInfo = book.volumeInfo.averageRating;
                }
                $("<tr>").append(
                    $("<td>").html(
                        $("<a>").attr("href", book.volumeInfo.infoLink).html(book.volumeInfo.title)
                    ),
                    $("<td>").html(
                    	imageInfo
                    ).append("<br />" + "Ratings: " + ratingsInfo),
                    $("<td>").html(
                    	descriptionInfo
                    )
                ).appendTo("#resultsTable");
            })
        });
    }
    else
    $.getJSON(url,
            {
                q: specific
            }
        )
}

