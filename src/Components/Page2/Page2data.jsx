import React from "react";

const Page2data = () => {
  const cards = [
    {
      title: "Rishikesh",
      img: "https://media.istockphoto.com/id/2210922717/photo/lakshman-jhula-bridge-temple-and-ganges-river-at-sunset-rishikesh-india.webp?a=1&b=1&s=612x612&w=0&k=20&c=9ukhwQzdKXuOtMUaWgY9XHYEVk9S3Ts_5UsSp3au0h0=",
    },
    {
      title: "Kedarnath",
      img: "https://media.istockphoto.com/id/1209865783/photo/view-of-the-kedarnath-temple-lights-at-night-with-mountains-in-the-background-in-uttarakhand.webp?a=1&b=1&s=612x612&w=0&k=20&c=QVhFzS1LoOjrJYiMVLYBtHAXLEEaU9UIQ_ZVL8isYrI=",
    },
    {
      title: "Badrinath",
      img: "https://media.istockphoto.com/id/2227491222/photo/badrinath-temple-nestled-against-a-mountain-backdrop-in-chamoli-uttarakhand-india.webp?a=1&b=1&s=612x612&w=0&k=20&c=d4JsGOcj0LppuAFG8QAudwbl9eN9Ca032fq1j9IBLcE=",
    },
    {
      title: "Nainital",
      img: "https://media.istockphoto.com/id/1160153523/photo/beautiful-bhimtal-lake-with-scenic-landscape-at-nainital-uttarakhand-india.webp?a=1&b=1&s=612x612&w=0&k=20&c=Ko9kaFfIz6nTTfMOdVUPDFVeydNZ4MkvAuZ7dp4_CeU=",
    },
    
    {
      title: "Yamnotri",
      img: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBwgHBgkIBwgKCgkLDRYPDQwMDRsUFRAWIB0iIiAdHx8kKDQsJCYxJx8fLT0tMTU3Ojo6Iys/RD84QzQ5OjcBCgoKDQwNGg8PGjclHyU3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3N//AABEIAJQAzAMBIgACEQEDEQH/xAAcAAACAgMBAQAAAAAAAAAAAAAEBQMGAAIHAQj/xABCEAACAQIEAwYEBAQDBQkAAAABAgMEEQAFEiETMUEGIlFhcZEUMoGxI6HB8AdC0eEVUvFDYnKSshYzc4KDk6LC0v/EABoBAAIDAQEAAAAAAAAAAAAAAAMEAAECBQb/xAAvEQACAgIBAgYBAwIHAAAAAAAAAQIRAyESBDEFEyIyQVFhFHGRI4EVJDNDocHh/9oADAMBAAIRAxEAPwDt2MwMK2Lrt9cbCrhvbV+WA8Gi7J8eO4QXOIGrYVBOon6Y5v8AxV7VT0yQ5XRqU+ITW0g5rYi3p+uLUGU2JO3PaFs9rpaeM3oVJVRpuLrte/Te/W1sUuuGinhZZAGH8ynaw5XGI7OY0jRpDEQBrf8Am54CzbMXvwkvbfvHr7YXcJOYKtkM2YyOGXicOxIIGBo45agxMA3DdggYxmx35+m+PMvjhaSSSqu6qtwt7X6b/wBMNhmUQQpSxBUWwUFbAj9MGb46ijT12F9flxUCWh4s0QIViBfvXHL3wINdPXxrVQ2bnpbcctsHHNpHZysjxtqvoUWBJvgAqamW/ePe3JH29sajyaqRav5GEFZHIXjloyXbddBC+mHkEnxtVUU1QdHAvzN9RwjYFK2S0NlMYXUG6EAgWHkMESd2tdjdWeAMTa5Fze3sAPrjMoJhF2F+aziPiwwqFQnSCDe/j9vzxpTstNTlnkOoEabDa+3XxxNURKZpNSqb6VHgAdz+n54DrbioKOSVQ90dWJ/YwRLVEBhC9VUHSC19yQOuGCo6Kt0VyTYbjla1/LngnL2NJlcvdAL7yuT0A2X874UpJUyVKrCrPIxsqqN/Ty8fzxFsvsbQQcepkVbRjqdXyi4v/QeuLXBkNVUU8fGpkpotJ0LO2g6SfC1+nhb3GEdLStTy6Zo5HqGNyQbKtuVzbfDujirsxpKpZ5A4pICSoNxseY8MYySUI2wmGHmT4msuU5Rl5WaszN3IItDSQgAWJPNtWroOQx5V9s6qdDTUlJFwoV2aps9rW30gWvsN9+XPCUpV5hLop6eaU+EaE2wwpOx+ZVOuSYw0oIIK6w7fW3ji3KMe7NwxTn7UEZPVZj2gzb4KeoLqAxK3svdt+/pgeZVaOeikdi0ExO/OwbcfvxxY+z+RR5JNJmSzzNMEex2UWuLgc+eKjmpqabOnm0l3DlnsNmB5jAMc+WZ09UMZcE4YE2vkir5o2DLJ/M6hQBsAPHx5j2xNJRNE0VYJVKRupfu3Go728/M4Gqxo7yguXbUl72AG5ufz+owyiWWKnEbmNnbcnTceNr+X6YZboRXejzPaES1PxTSlI3jV7va4AwjajrCSIRZF2Hew/qKZiiLUSvNBCumNY+reZ99sKRT1ekXy6ZvAhCcVFltH04ZRfuaRbrjb4gagWZTytbFZbM5JE7kejbbUb39sDf4g4Xe5YbG1/tieZN/Atsd532hp8qo5ZpdRZTZI15ux6Y5hn7Tdos2FaY+E3D0OpcN3Re3W3M4ZdpXetqYbWOhWZmc3IPp6A4XLLwKZjAqNzvbcHywrmzzWl3IrsEzGPRTW4iskKWFzfSvgCcUwcaolLxxllXdt/ti0VomqHSNgCw73Ky2/ZwtzHLJ1KPTACRtiiDYDpjeB8fc9sJoGgk4FIxkiQM5AuRvbpzH+uPZqSzcRVUSK1yAbg/3wYtFK0IbgNUvsSunkQeeNXyissXeojWbnoVgTbw3xrnFO7MXG+4pqVSNrlCsoAFyeWNgksdOs9iwuNwPPmcHtlZiYRT1KBTu24LAemIKmFCL0dSAAP+7fmcaWRPSIpX2J4Xaeqp9TAm6sAvI+F8G1KItWzyoQqRK0gA8Bqt7EYVZeGFQpA2DBtXM7D7YIrpjwp0sS0xERXr5+9hgnyFXYWSzaKUzFizSnoN1vffBWW0csxqJ5FuIBq0He58z9PyxHIyClKNTAPfruFG4H2ODqSphpKKTXMSJQDKSOVidhbpyxHdFqhdVao4WQy6NC3dLXuTy/XB0DmhyyCOKJhLVMxZ7d4n+W3ht98R5TljZpnJirhI0YUyOEYG+wNr+hGHlTE8UyPojiVEP4fzyW5AX3t5/sYy5K+JpL02JpoqmlpIpZKoM77sDtbnsPz98WbsHCk1JVSW7jTLAgUnewJa9vMj2961KarM6QwqACsmlbdetv1vjoP8P8vakyvLksw1maZ9Q6WP6jAOqyKGFtjPRx/q8vobQZLGtVT00p02dRaAc9gT9MESUlNDSTzJT6+61mPP5R+eD6N1/xCEgOwLlV2sNhz/Ie+FtU5GVDgRXLKyczdRpsT48vtjzcs05SSkzpc5PQNXwO2WrBGEKwqksrINh322H1AxTe0NAPx6jSL6Vv5A3F9vMY6fDSl8ozBEjIuhCm1hst/vfFJrEM1OV2tJCw0kX1Fe99r++GOjz3a+mNYorJhlE54qvX1SRRpqAYX5Hl1J6jbDB6tmhSCVwp2ZjbmLXt72GFlXFJTS2iZVjPIM1t/wC2+CKqGRKCGpchVmJUR3ubLa9/UnHpLTPNyTi2mC1UjQ0ihyUlL3dTfvC3X3wv+MqLnhuQt+nXE9VLxY/xdTBSF1X5eONVjgQae8f/AC41oGd3p5IIi7SKO9uEPK/tvhXmNUUmUKe6w7xJPK529fXGtJXxVMRiXvRfM5JJtz39cIa7NolkcIokAIVLra3oPU88IyzObcYoxJqiLtFmSlO6TbqTsCdtvywjOcORFHBE+wtZdh7dcSTKahyjOzPe/eHyDysdxsffG9EI6QHhhJG/lZgLrtufe/vi1CMI7VspJI1lM8VjOulyuwJFx1ttiODOyjFAz3XkOvpgGvrWMh4zgqRq7t9jhdHE9VUAopVSRvy2waEOSuRKTLea95qfbUjNz2Kn9+WK5mM00dQ7yGQi5KMG3tjepqJ1ppDGWLJsWDX25YFirTPC0LAs4GrUTv7dcTHh4srhTNWq+JGLRNJJexe9reA9ceaZFmUNsCL3O2+Duz+XvmCT94Lpc95h1AG2Pc0y+pUQy6AjnbmTY3OCcoJ8TVRCKB4JZBMrGFguwVRbYXPhvgKvnRpZJhIXlkvaFduGBvc9OvIe+DXpPh6cWmWT8M6gOY6399vrhTotE7FVEsqj067AfQYkWn2NJ6MRSkN2JbULsPDwH54gkkeYJDoIH8xblv1OJEV1kszkOw7wJ2w17NSRfGsJohVIhCKCNlvex97Y1J0rLq2SZVM+Xwww0otPK93fmSBcHT4iw++CJllqqhHmkZluLsxtew+W49L8sHVmX/CV8U9UNcJmDEKNgOek2/e+IK2qWDVZCZ5IlKITexLd4DoNvtgDlbtBKdEDTuYL06C0TFVANhqPUDwx1ns/TfCwslyWpqEQrYXFyBfz/lxzDK1aozWghc6QZtRUcgFN+npjq+WBhllbM7SDiGwKdP2TjmeIz44a+xzoo/05z/sQZPUwyzoQsj8NJGDObX3APdF/2Ma8RJcuRFU65trRruqnmfywNlx0wSl1s0UB1up1lefyj6HBWUQOsXHldyWX+fmASbb9McXLSk2PcfkeU6gU7r3mUkr3j05csUKotC4vYiKT3F+Xp/XF+hjVIogyg93xvb3xRM/rEileCNVu2l9Sjz2/MYnh79c0/ka6G5OUV9HOs7oXPahKONANT2Uk32uTiOQoKt0lQlVGpIydgfU+V8WLthT2qKCvjAV3Gkk7WJFiT+eKvnDGqkEsTEs7FCfrzx6zpZ88SZwerjxysFelkrZmeNUEYI1kHp5+dsCTNwZXRb7HfVguGtm+KRKYDgxjSqadjb+Y+JxvFmoVbS62YHoBhjaF9F3irIaTLyJrfiA/PcXIxX82dcrp1SNnkqahfwyLd0eJAGHtZSULqnFqTMIgRHAg7rEcvp59d8CQiOmE1VGt3dhu3JbcumEVNJ8mCfp7leEVQsKmZW4bHUwItrPPnfE5WSGJUPDjLHYK9/0wXWOlRIZKhpFcABdL3v4Ymy+ipp0M0wlaR2/DA6keOC+ZrZFt0JoaBppdcuohgfIfvbBNSEp4OHwOIH73PSCPPFmVqalprBmedDpbh2J5b7/u2E1TUF34cUlnc/MQNhbx+mNQyWzbSiaUrQrEBMGSJl0lbWO/O55+XLEq5LFU00YWRQY/m4lhsfDry+2JxDD8OgWwc7hza7Hba/12wPPLwHEReWNW5yWHdHj9D5dcXKdrRiUkGh6PL4SKccWUKAZGXn/TEAq5qiXRKBv8hcXC+XliOVooUXhzB2t84IFz54Xzy1Q18OKZ1Au3DQj68sLqCb2BDquJJfwo5RGhHfs92OAFyl5asKgGiMa7g2Mh8h64Mo8saqhWSqhlR1tzIFr+XX0w0o6KOJQZ1AZWtfUBqHn4HF+b5fZ2ai2mJpxl0VHIsYEc9gCSL6QbjbxNr48yWnh+HqWgopC4BMba9iAOpPgcOp4cvrIiskcYLc+/Y/liMrDRxaKcd431Dbe5vbEWe1S7hvMRrf8AEoIA8sETX4jnmbjl7X3x5UwxxRmYiFtYsu92UWtz8P1JxvDmSxVMc+lTFcgKRc33F8L6svKjtJIXCsdJHh0xOTap6Lc7Q07LPGucPLMqJDFTs1rDdiQoHszewx1NZo6fIg0aCxjJ8t/L6jHG+z8iPPOeS8MA96/XHXq5AuUEaCw0Drji+Kt+Zjh+UdrpccV0kWvlsX0FYy5PU1isqEoDoO5HM2t6HDKZ7QlN91sBbbmQMIMn4bZTMoUKjvpIYfLba2GryiWogTiE3NyF8iTjn9RCpyX5GYR5Kx1qIt3bgciTjn3atbVbG2k8JgRe/Jmxeta6eRNvPFG7Vd6uK20gIQPO5v8Argfh3+qxzw9VlIe0dL8Z2ceWJSZIZbqD/wAX98c9r4I6OIQB3etcElge4gPn1x1jLRxsndBykHL1UH9cctaKNiySlpZ1N3G3K+1/pj0nhmVvnD6Zx/EsaTUhUtK0UTniaGvpCg74BIZdiCPIjDoWlMqkSoqPqJ0ct99+nhgNykjakWGJP5VI3t547CZyWi8vFl8EgdF1yKO6dRva3n6YCqZY44jpkIDtsLat/TA6U9VXuWVW5izHkMOKTK5LgvC+peoFvbrjm0o95WA7uhd8KZIxDUvYOe4LDu+BO3TDqCOVGTToEK7Kb8j0/rjWhyWZpFccSO7XJcX7vj5ffB8lJEkJieY8JydlO4PI7+vl1xUp7oPCoiOtejjpmTitJpJBCDZj69f9cKEbhMzI7mO12ULa/ocPc1o6IpBAJ5FVBpVQ1r35+XXmcJ8yngpY+FTKWY91TzIHT6Wwzj2tEnsV187xLe5AIubkb3wHPPNJTAMGYHcW6Y0njmnlGwIaxsNsMWYOsVPckmw4YI58rE9MM8VExQvpacyRkyOR4g7+wxa6URZbSnVWMSbG7c026AYF/wABjWNnkl4cj2uEPQb2BwDm61KpoWFhc82cbDpywCbWTSYN12GdPmFNLN3ahJZB8oIKWPlbr5YYSV8IjihYByOrKRYjFNyeJkr7uo1KrEE8gf2cHrI0ayyyRiUrsoNiGPIbYHPpo2aUB1UZinEEsSogY2ViOfja/wC+WK5mlXBJKXDO7A/5tsBVk5lfXPfiFr6VFlQHoB0xCY2nYJHe42IHicGx4Iw2WooKTMFhfUC1gCQttlPhjFzKQ3/Ec+CjqfT1wSuT6KfjfOEbTJY3N9uQ8rj3wbQZMEbU66GPgd/7YmSeOG2N4ekyZfajTI5TFNUs8LJJOqpGvnfck9Bh/nmd1ebzyU7yOvAayx3ASMDbUBzJvbc+3gJKsVJEvB7rvKsQbmSTYm3ibH88VqqmnFfO8RZL6o+XNQf7YAoLK+bVDsmsKWJ7SL1kXaQUl48ytLA73+IQX3/3gP09sXbJ3+NIqlZDHbSjpuG9PfHD6eWROCs6l4IiSE5c8Wns1nWYZYRPSyRgSEs1ITdHF/yPmMIdf0CyRbg9sawZr9CR1/T0LX2xTO2K6K2nkFgWDjx6jD7JO0VFncZWFjDVr81PJsw8x0Iwq7bKB8KdrjVa/wBMcDpITw9QozVMf6Nvzkjfs418qTe5VUH/AMRtjmWbU8hzesiikMbGd+l7jUbY6V2UcvkwJse+V9umOd9pq16HPsxVG73HJS5+W9jyx3fDX/mciOf4n7L/ACL6aGUCVZkYkga77b32v98SxUdAYwXVWbrdrY8hrOLTEmIrMeTliAbcxgeKaMKb1LR3Nwqx3sMdtxbOGmjpqQyQhmkCRoo20ncDpv0xLEWELfDFGLNcykW2HMC9ycDhTVMvFmWRh4E2I8/HE88TxyRMrPGQSAbhWYW5WHlc7458IxvQKMVytG8VQoVkE5VXFxpU8Qm9unL7+eBM4Z+JFGnyAHvNdWY22A8ffHpmhvcQtHovzWxZee5/vgSXNS7KkUcbX/kHzqAMHjh3YbQrZuDDLE1IwN9RcHWw+mI6lUqq7gxQ2ZAAZnTbzHK5JwRVVUiwJHTSCKQajYjvHVyP0wvmqcxelS4CQxqNWl9yxJH1P9sbUWmRgk8FNTRSSNIxlDgd/mQL9Pp9sB5BDJV1nxZZkRWIUC13a3Ieg9sS0OUy1tWVqHkUHu3G9r8x5dN8OIOFDI1FRKojWN41e3Qc29Lm+DOVKl3M1bN5f5poU/EChEYHqeZ9Biu5iJ5JSodnKbMel8WiU01LlCmSRikjgIV5gb3N/bC6jhnrp3VY1ZAdweQGw+bxvgMWlskoKhVTU0sYOuN2NgzWNlA9f3ywXNSlUUtdRYlQfDxwfmk8VHElLERGCDrjVBbpbu9f2cBV7SND8YSUgMeo2NnJGxUnpv8AlbGlO9hYYJSFcNF8VWcGNUV3NxquTexJt7YIiok4SyuRAi3FwxJ+pxL8XHRUpqKEqA6hY9rMWvdmvz2tb3x5UUEod5Fdv8IMnFj32YHfhjz6eXP1uTcl9DGPHHG+3IawLFSWjjRCYoi2ljYFnIFz47Lb6Y9XM8sNO8zyOqoSvD4Xfv4KQbW9bYTVzTywoJFAklbjM3VRuAo8gN/r5YhWn4gBlQhupU2vheWOD3Jj8J5bqKoIhqHzPOqSWzpBFIqxR3vpF/uTuf6DErUapUyiwNpGG3rifLoNNREQoWzg2J8xzwfLFpq5Q29pGB9zgWXN8INg6dJ7FstGpj+X2xrQRJBUraImRzZXv8uGRsVt54FfVG6yLuVN8Cjkck0xiWJL1IMlpTrWSNjHKm6uhIKnxviepz2oqYIoM4YO0eyVQHO/+cD7jCKSvmSv+JkXUunSEDWFsaUeYRvPVS10hFwNCcx6DzxawOrauv5MvqIqSa0zo/ZRSnZ+NWA1a5D3TcN3jjnvbKmMnampbZg6qwB690YYZNXTwRCoyxnhicnVBIbo9utunqN8L+0UsuY5olbHEY5TGI2jvcgi92B6jGekwvH1Up3pivW3PBYnCSCoMUqlRF/MDjSnjaVWZFVRqIte2CUneFDGUXWx4ha1wfrgGpeVZmMXdRjqAXpfHXWzhNHWJa+kidxxVilQmwi7tzb/AC4EnzOmp0MbzLI6ruGYBT13+v3xXGrsoj7tTLPJpGkLFLYDw3G/05YFpVhzCZvg6EysGIF11XY9B44FDHGNlPQ4lzCjVzUNKYo7d25LbgXuAeeNnzCaaicQyawzAgyUoAJ8L6r8un6Y0osjqqmUPVSQw0wH+yuWv4WB++H9Pk8mhW4SxRA9x5JFt+74uUvhIly+EVumWqdlldVYM1+6n5/v3xFPRTVbKsrRonIre2rfoBfFvqsv4CLzPPVI8l9/pYWtfAGo1D6KeN3G4Bi2PLnfAZZJJ7BylNaZWpJEpKcSOAZFuFGo963P9MS5WFA+IqXEYkax8At77eN+X0w1rqKgoKdHqJQ0jA8KnTa/ifT8sKlBZ2MgGrTqCqdtzsq35kna/ni5ZVWh7Bgc9vSD4q5iyTSizFiyMdmAG55crkhb+GJssq6Z6AGpjklhaZg0sXdlQH+YE/MAb7HoefIYrmc/jM1JST06JsXZpVUKw6ar+Zv52xLlU6UcFOtQ9Mwi1RuUnvqRtPP0K3HmMTynxsKs0FLglr7H1f2GqjRfH9mauLMFLajrOmRvEG/X2xUhJmVHUz0tZAI5RJqmpamPa9/mAP3HMeOLbl2cz5Sfi45RApYKr/NHOOhI8PDqPHni3GryftZTJHm1IIpksEaTYgnojdfTn5YxDLSqS2M5MKk1JPRygwzVTI87amUBR4ADkAOgGCY6YKd19sWvNOyU+XEyU7Gop+YYDcD0GE/Cte6kHwwtkyts6GDFBLRFUwArAOY4I5723J/XHiQA6b4KlAOkKLAKB9fHHqpYDbAJTY1DHogWPS3oRbErG8pY/Mbk+ZPPEgU9LY85vuNxgfI1xS7Gq6V5DEDR3Fj44KCW5i2NWQXAOIpUarQsnp0bYi56YXT0lr7YsRiuxNsDyU+o2C++GIZ6FsmGMivSPUrCIOKREDyHQeGGhraSQw0wJcsAA3UHzPjjyekO+2AND00wlSxYePLDSlHIKSUsT76DJ6Xhqw0Kbm+sC9vHb9cDpE+kWCAHe5I388E5VVyVNc/xEsYULtHcAfT0xManLNb6a1Us24Dkb/Q40ss4Pi1Yrm6fFk9UXRqsfZemeTT8dXKpYoBTmNSOmq5ufoRyOGA7RFI0joo6ejj27jm4I8dK2PS3M4QrT15yV3EBaVZFa2i7cPceG4v9/XENPU8JBBmehXqLgFohen8GO22/MeF/LDjRxx9Udoq5j3cwpxGG+WOMKbddzc4CnzKnaoSoqIHkkUkh9Yub+fPCOSgzRZTF8C1/EQKVPnqtYjzvjfNHiiy6igR9cnfaRlXSt72sBb9/XF8SWNW7QBCRBJJTn/jY/wDUTiOHtTXUJY0uYC7Cx7tzb1FsVa58cYLk7c8XwiZss03aSWuP40MJfhcMEta53tzPnjbInvVrVVDQoYWVFaViSoFybE7A7GxxWiQLeW59cP8ANw0FNl7hzxHjXWPEm+M8FHsF5ykqb7ALUNegkSSMGRgpB4im43N73xq8UqzSLI0SpJsCZkNiOXXxxtWloJ7xFww6g8hiOWSeRLtN/IH73Nt/TnjaMO1pBmXz5xSN8LS1GlC2oxmVSo87b29Rhu611VVGauqYZ4ihZSlQCUa45A2P5YRSU2bxxaWEhS4FlYNY9AbYlyHj1lUySSMdNgAd7b4xOKaC4csoSVFsoM/r8viiWKWQ6nDqZWLhALBhzsdgfzxNmWcs1PxZqKBp9WlTACuv/eK+G/Q/bFR1Tf4hPTRySHQStum22wwFWZjUqzw8aS693Vq32OF306k9jf61xi+Oi1mszGSxWgU+HdYY24+aaQDRov8AxA/1xSoampkqI0aolOpwPnPji7/xMpFo6bL5YCYye53Ta4AxH02NNKkAXVdRJN+Y9fsacfNr9ymgFvFB/wDrHmvNiC0gp1A6nSP/ALYowllbnI//ADHEkep540YPKGYApq+bfljf6aH0v4B/qM7/ANyX8/8AhdL5tewlhUnluuNdGbXN6qIE+LIMTfxEhj/w+CbjxSSI4Q8OOwtv+eOfYrHihJWl/wAEyTyxdOcn/cvLQ5gAS9bTj/10xE0FUU1/4hAFPjUAA4pyKDjpGYUkDdjIPwpZTHSKeIqsE1BbkC48vDFzhGNaKx8536nr8sr7IWO+bUg8viQf1xBJTI3PNaP/AN/FcO2PL4KsaBN/d/yx1JlyO2mOupZG5hUcsT9ADgyiy94ImWRYGOq93Dg/9OB+xKh+0UCnqG+2OhvlqM1wMZm6dMLijatFQEuVyFVjjnRVUCLhyspA364grssy7gk6aj4ggadUl+Ztf3OBM5zFKrMoJqeJIVKoSq2sP9MQzz8aqj48xVXKo7n+VNX+pwWd8tA4rlGzzNV+EAipaqdoDZeEzmw29sAVv+xT/LEvuRc/fFllp0XI47zo9KZHl0yJ31YnSvPmLW/PBeT9j3zXJ58xO8UVQlMWBvZQguwHXewxuPZ2Ya2qKNpOJUHCs7Lud1Bxf8k7KtDS1nDpqWulqSUpxUJvGi6rt5E259Leey/s7/D/ADnPMimzeCBxHG4CqzhTIgG+i/MjbwGMN0XRUSXqJAAou5sFRbbk9AMWOeWizCOlfUwZAEEZtuAOeL3kHYGiocy+KzKaB5ZkIgp1I0QnTuxYj5hzFuRwNB2CpKGpaohLTx7pwgwO3UrfntinsJjinLjZz7Ok7yyMpUaSQB0xFNw4Hs4v3LD2xZczyLMc3rqiHJsumqUiAuVABQajsbnnbFYziGRalo3FmQm4PS22KSI3UmwdK+ohcGGeRAvygNy/d8WLsDFFJXuKhrFiCgIBLWv0PrhJV5PPS5XS18hTh1DEBQ3eW3iP74tf8OZqKiikqqsM0pmKwWA2sovf3GKyezReNN5FYuymNZ+0uY9Rx2t/zn+mK1mG1fU/+K/3OLV2IAlzStkYhvxASw3G5fCHLcrqc8zCWKlaJWJLF5X0qN/HFx7szJWkB0IvW048ZV++Og/xWYGgy7a15HxU8pyKvfMmVYbmjlXi2YWFjfnfFi/ifKHpsqXe5DtY/T+uMt3NGopqDKGnynBmXQvPXQpFCZjqBKdCB44EjBKm3TB2WTzUVekkTtG/y7HmD0wR9gaL1/EIr/2eikWaM65VXTGtk5E2tuQeu/gcczx0Tt/FJD2cpI5m1v8AFAlr3v3WxQoqOomSR4omdIwC5A5YHhXoCZ3czSG5JA3J6Y6ahSXsvwWRn4dH3lYgC+i4tbfpjmUexuLXx03KKQr2aeo02EtCN/GyWxnMu37msD2zmMgs2/hjS2CnTUQQLgkW88RPGxkYBTYHBkAkqY67DMB2no79SR+WOuBL/LGrDxIOOO9kiY+0lD0/EsfY47GhUXAKkX5g/wBcL5/chrp/aziFYbVrIOXdH5DE1PCs+a00El9Ekyq1j0vjMZhya2xNN0h/m0aw9m6NI9g0rM3me8cHZBmFbT5O9PBVSRwOzlohbSTt0I8hjMZgmFXjm/wynrJD90WbIFWpyGlZ1CmZG16Nr3ZicXvsdOarsjR1ToivLGQVQWVQCQAB0xmMwqxj7OXSZpVR0MNQJLyBlNz1ubfrh7l1ZPLBC0khLPIAT64zGY2BLJRxJT9p86WJQFkqipHgBCjC31Y45mj27YJAAuiapkWTbdgSbgn6DGYzGcntGPouOZ5HlkuX1NMaONYUj7qrtYgbH1xVuHDl9J8JSQRRoqhwwHe1EDe/jjMZhXpnadhOoVSVF87d5Ll2WzUdXQUkVNLOrCXgoEV7DYkDa+5wk/hV2DyTNew8mb1iTtWzcVQ6y24ekm2kcunW+MxmNYW3jbYKeuNF4PYjs++W0UfwKh3mR5Jl2kkPK7N9ccW/iXGsSUyKNkldATzsP9MZjMah3TNW+Mgf+FeU0ObZ+6ZhAs8cVO0io/y6rgAkdeZxfx2eyrLswoMxoqOOKbiSIVG6H8Nzex690YzGYXyzkuqUb0ExxXk3Qh7alajspJLNGjONJBI5HVa4+mMihTLaVcvptoYxcE8ybnc48xmGcb0geZKyv0UUaZ9VyrGmtUDL3eRPXFroJGqMprI5TdUBCjwFjjMZjeRvy2eg6eEf8Kut3/2cxkULEFXkrG3viCpdlmkUHYNtjMZjUTzeQM7OOWzujJ3IlFsfQGSZbS1VEZJkLNrIvqOMxmBz9yJB+ln/2Q==",
    },
    {
      title: "Raja Ji National Park",
      img: "https://images.unsplash.com/photo-1731209273359-bc42b67f53ed?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fFJhamElMjBKaSUyME5hdGlvbmFsJTIwUGFyayUyMGltYWdlfGVufDB8fDB8fHww",
    },
    
  ];

  return (
    <div 
      className="w-full min-h-screen bg-cover bg-center py-16 px-6"
      style={{
        backgroundImage:
          "url('https://images.pexels.com/photos/1107717/pexels-photo-1107717.jpeg')",
      }}
    >
      <div className='flex items-center justify-center gap-4 mb-20'>
                 <span className='w-20 h-[3px]  bg-green-500 rounded-lg '>

                 </span>
                 <h2 className='text-5xl font-bold text-white'> Latest Gallery Highlights</h2>
                 <span className='w-20 h-[3px] bg-green-500 rounded-lg'></span>
          </div>

      {/* Scroll Container */}
      <div className="overflow-hidden">
        <div className="flex gap-10 animate-scroll ">

          {/* Duplicate Cards Twice for Infinite Scroll */}
          {[...cards, ...cards].map((card, index) => (
            <div
              key={index}
              className="h-70 w-90 bg-white rounded-xl shadow-lg flex-shrink-0"
            >
              <img
                className="object-cover p-2 h-56 w-full rounded-xl"
                src={card.img}
                alt={card.title}
              />
              <h1 className="text-black text-center text-2xl font-bold py-2">
                {card.title}
              </h1>
            </div>
          ))}

        </div>
      </div>
    </div>
  );
};

export default Page2data;
