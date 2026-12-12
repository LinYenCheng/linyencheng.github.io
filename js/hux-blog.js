/*!
 * Clean Blog v1.0.0 (http://startbootstrap.com)
 * Copyright 2015 Start Bootstrap
 * Licensed under Apache 2.0 (https://github.com/IronSummitMedia/startbootstrap/blob/gh-pages/LICENSE)
 */

// Tooltip Init
$(function () {
  $("[data-toggle='tooltip']").tooltip();
});

// make all images responsive
/*
 * Unuse by Hux
 * actually only Portfolio-Pages can't use it and only post-img need it.
 * so I modify the _layout/post and CSS to make post-img responsive!
 */
// $(function() {
// 	$("img").addClass("img-responsive");
// });

// responsive tables
$(document).ready(function () {
  $("table").wrap("<div class='table-responsive'></div>");
  $("table").addClass("table");
});

// responsive embed videos
$(document).ready(function () {
  $('iframe[src*="youtube.com"]').wrap(
    '<div class="embed-responsive embed-responsive-16by9"></div>'
  );
  $('iframe[src*="youtube.com"]').addClass("embed-responsive-item");
  $('iframe[src*="vimeo.com"]').wrap(
    '<div class="embed-responsive embed-responsive-16by9"></div>'
  );
  $('iframe[src*="vimeo.com"]').addClass("embed-responsive-item");
});

// Navigation Scripts to Show Header on Scroll-Up
jQuery(document).ready(function ($) {
  // Keep the scroll-aware navigation active on standard laptop widths too.
  var MQL = 768;

  //primary navigation slide-in effect
  if ($(window).width() > MQL) {
    var headerHeight = $(".navbar-custom").height();
    $(window).on(
      "scroll",
      {
        previousTop: 0,
      },
      function () {
        var currentTop = $(window).scrollTop();
        //check if user is scrolling up
        if (currentTop < this.previousTop) {
          //if scrolling up...
          if (currentTop > 0 && $(".navbar-custom").hasClass("is-fixed")) {
            $(".navbar-custom").addClass("is-visible");
          } else {
            $(".navbar-custom").removeClass("is-visible is-fixed");
          }
        } else {
          //if scrolling down...
          $(".navbar-custom").removeClass("is-visible");
          if (
            currentTop > headerHeight &&
            !$(".navbar-custom").hasClass("is-fixed")
          )
            $(".navbar-custom").addClass("is-fixed");
        }
        this.previousTop = currentTop;
      }
    );
  }
});

// yencheng custom
function removeFbclid(theWindow = window) {
  const currentHref = theWindow.location.href;
  if (!currentHref) return;
  if (typeof currentHref !== "string") return;

  const questionmarkIndex = currentHref.indexOf("?");
  if (questionmarkIndex === -1) return;

  const url = currentHref.substring(0, questionmarkIndex);
  const hashIndex = currentHref.indexOf("#");

  const query =
    hashIndex !== -1
      ? currentHref.substr(
          questionmarkIndex + 1,
          hashIndex - questionmarkIndex - 1
        )
      : currentHref.substr(questionmarkIndex + 1);

  const hash = hashIndex !== -1 ? currentHref.substr(hashIndex + 1) : undefined;

  const params = query
    .split("&")
    .filter((param) => !param.startsWith("fbclid="));

  const newHref =
    url +
    (params.length ? "?" + params.join("&") : "") +
    (hash !== undefined ? "#" + hash : "");
  if (currentHref === newHref) return;

  if (theWindow.history && theWindow.history.replaceState) {
    theWindow.history.replaceState(undefined, undefined, newHref);
  } else {
    theWindow.location.replace(newHref);
  }
}
removeFbclid();
window.fbAsyncInit = function () {
  FB.init({
    xfbml: true,
    version: "v8.0",
  });
};

/* Simple Lightbox */
(function ($) {
  // Open Lightbox
  $("img").on("click", function (e) {
    e.preventDefault();
    console.log($(this)[0].currentSrc);
    var image = $(this)[0].currentSrc;
    $("html").addClass("no-scroll");
    $("body").append(
      '<div class="lightbox-opened"><img src="' + image + '"></div>'
    );
  });

  // Close Lightbox
  $("body").on("click", ".lightbox-opened", function () {
    $("html").removeClass("no-scroll");
    $(".lightbox-opened").remove();
  });
})(jQuery);

// A local search script with the help of [hexo-generator-search](https://github.com/PaicHyperionDev/hexo-generator-search)
// Copyright (C) 2015
// Joseph Pan <http://github.com/wzpan>
// Shuhao Mao <http://github.com/maoshuhao>
// This library is free software; you can redistribute it and/or modify
// it under the terms of the GNU Lesser General Public License as
// published by the Free Software Foundation; either version 2.1 of the
// License, or (at your option) any later version.
//
// This library is distributed in the hope that it will be useful, but
// WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the GNU
// Lesser General Public License for more details.
//
// You should have received a copy of the GNU Lesser General Public
// License along with this library; if not, write to the Free Software
// Foundation, Inc., 51 Franklin Street, Fifth Floor, Boston, MA
// 02110-1301 USA
//

var searchFunc = function (path, search_id, content_id) {
  "use strict";
  $.ajax({
    url: path,
    dataType: "xml",
    success: function (xmlResponse) {
      // get the contents from search data
      var datas = $("entry", xmlResponse)
        .map(function () {
          return {
            title: $("title", this).text(),
            subtitle: $("subtitle", this).text(),
            excerpt: $("excerpt", this).text(),
            keywords: $("keywords", this).text(),
            date: $("date", this).text(),
            content: $("content", this).text(),
            url: $("url", this).text(),
          };
        })
        .get();

      var $input = document.getElementById(search_id);
      if (!$input) return;
      var $resultContent = document.getElementById(content_id);
      var $resultCount = document.getElementById("search-result-count");
      if ($("#local-search-input").length > 0) {
        $input.addEventListener("input", function () {
          var str = '<ul class="search-result-list">';
          var resultCount = 0;
          var keywords = this.value
            .trim()
            .toLowerCase()
            .split(/[\s\-]+/);
          $resultContent.innerHTML = "";
          if (this.value.trim().length <= 0) {
            if ($resultCount) $resultCount.textContent = "";
            return;
          }
          // perform local searching
          datas.forEach(function (data) {
            var isMatch = true;
            var content_index = [];
            if (!data.title || data.title.trim() === "") {
              data.title = "Untitled";
            }
            var data_title = data.title.trim();
            var data_title_search = data_title.toLowerCase();
            var data_subtitle = data.subtitle.trim();
            var data_subtitle_search = data_subtitle.toLowerCase();
            var data_excerpt = data.excerpt.trim();
            var data_excerpt_search = data_excerpt.toLowerCase();
            var data_keywords_search = data.keywords.trim().toLowerCase();
            var data_content_search = data.content
              .trim()
              .replace(/<[^>]+>/g, "")
              .toLowerCase();
            var data_url = data.url;
            var index_title = -1;
            var index_content = -1;
            keywords.forEach(function (keyword) {
              index_title = data_title_search.indexOf(keyword);
              var index_subtitle = data_subtitle_search.indexOf(keyword);
              var index_excerpt = data_excerpt_search.indexOf(keyword);
              var index_keywords = data_keywords_search.indexOf(keyword);
              index_content = data_content_search.indexOf(keyword);

              if (
                index_title < 0 &&
                index_subtitle < 0 &&
                index_excerpt < 0 &&
                index_keywords < 0 &&
                index_content < 0
              ) {
                isMatch = false;
              }
            });
            // show search results
            if (isMatch) {
              resultCount++;
              str +=
                "<li class='archive-list-item search-result-item'><a href='" +
                data_url +
                "' class='archive-post-link archive-item-card'><time class='archive-item-date'>" +
                data.date +
                "</time><div class='archive-item-content'><span class='archive-item-title'>" +
                data_title +
                "</span>";
              if (data_subtitle) {
                str += '<span class="archive-item-subtitle">' + data_subtitle + "</span>";
              }
              if (data_excerpt) {
                str += '<span class="archive-item-excerpt">' + data_excerpt + "</span>";
              }
              str += "</div></a>";
              str += "</li>";
            }
          });
          if ($resultCount) {
            $resultCount.textContent = resultCount
              ? "找到 " + resultCount + " 篇文章"
              : "找不到符合的文章，試試其他關鍵字。";
          }
          if (resultCount === 0) {
            str += '<li class="search-no-results">找不到符合的文章，試試其他關鍵字。</li>';
          }
          str += "</ul>";
          $resultContent.innerHTML = str;
        });
        if ($input.value.trim().length > 0) {
          $input.dispatchEvent(new Event("input"));
        }
      }
    },
  });
};

// 閱讀進度
$(document).ready(function () {
  var getMax = function () {
    return $(document).height() - $(window).height();
  };

  var getValue = function () {
    return $(window).scrollTop();
  };

  if ('max' in document.createElement('progress')) {
    // Browser supports progress element
    var progressBar = $('#progressBar');

    // Set the Max attr for the first time
    progressBar.attr({ max: getMax() });

    $(document).on('scroll', function () {
      // On scroll only Value attr needs to be calculated
      progressBar.attr({ value: getValue() });
    });

    $(window).resize(function () {
      // On resize, both Max/Value attr needs to be calculated
      progressBar.attr({ max: getMax(), value: getValue() });
    });
  } else {
    var progressBar = $('.progress-bar'),
      max = getMax(),
      value,
      width;

    var getWidth = function () {
      // Calculate width in percentage
      value = getValue();
      width = (value / max) * 100;
      width = width + '%';
      return width;
    };

    var setWidth = function () {
      progressBar.css({ width: getWidth() });
    };

    $(document).on('scroll', setWidth);
    $(window).on('resize', function () {
      // Need to reset the Max attr
      max = getMax();
      setWidth();
    });
  }
});

$(document).ready(function () {

  $(document).on('scroll', function () {
    maxAttr = $('#progressBar').attr('max');
    valueAttr = $('#progressBar').attr('value');
    percentage = (valueAttr / maxAttr) * 100;
  });
});

// 閱讀進度
