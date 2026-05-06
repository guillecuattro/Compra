const { useState, useRef, useEffect } = React;

const ICONS_BY_TEMA = {
  claro:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAADP0lEQVR4nO2dTUsbURiFz4QulIYWgktDxsGPNlisNJEK9QcUi7v+xK7ciRSCOynYtNaKdKNNo9tCGR1XIbFMNx1JzCTOZDI5ufE8y5C5Cee57/2aIbGefPiNIeAPoxFDsZJc/CjBtQ859Hbac4gtYxABCr43QTaRRcQRoOCjE1lEJmaDIh735mY1m41EDYjIhFZDvwpQ+MMlNM9eAhR+OnTlGnUOECkRJkC9P1068r0rQOGPhtucNQSRaReg3j9afEAVQCcQoN7PwVcFkJEAMhlo+KGiCiAjAWQkgIwEkJEAMhJARgLISAAZCSCT5Mk4KjPbXtdrf94/JXyTZFjNZsOoo4iw4O9ikgijhqAo4cd53zhgjIC4oZoiwRgBk4oRAgbtzSZUgRECJhkJICMBZCSAjBECBt1YmbAhM0LAJGOMgLi92YTeDxgkAIgeqinhAwYexgXoNFQMBaOGoElEAshIABkJICMBZCSAjASQkQAyEkBGAshIABkJICMBZEbycO7MttdxVGzbzig+NjYXF/WRf2bqFRCc25vwkBSD1AUEPd/EmyWjQDdkyGgSJiMBZCSAjASQeXD7AMZavx/aB5DRPoCM9gFkNAmTkQAyEkBmYpeh47bc7IWWoWS0DCWjZSgZTcJkJICMBJCRADISQCaDhP+HK5KhCiAjAWQCARqGOFhj9cOtlcoelpYWYNs2Wq0WDg4+Y2PjDSzLQr1+jqOj71hbK+Hm5i8OD78hn5+F512jWHyGbDaL/f1PmJ6ehuu6WF9/jdPTM7iui1LpFWy70NHeuNA+BNG/1fy8A9u2AQC12i8UCgWcn18AAFzXxebmWzQaDbiui62td8hkMlhZeYGrKw+ed43l5SIcZ+5/az4cZw6+7yObfdzV3hhgAWP208W1Wh3V6lcsLi7g7Ozn7euOM4dcLofd3Y8oFp8jl8thZ2cX+fwsTk5+oFx+hWazhWr1C6amprC6+hK2baNS2UO5XMLx8QkuLy872hsXwv5RW4dz6XM72oStguhD0YTTka+WoWR6CVAVpENXrv0qQBKGS2ie962Cgos0MQ9O344cdQ5QNQzGvbnF2QeoGqITucMOshGTiN7EHin+AdeA4jjFbr2vAAAAAElFTkSuQmCC",
  oscuro:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAADQklEQVR4nO2dz04aURjFz5AuNGXFWsI48U9LbKwRTE3qAzQ2bvogfZCufIqu3BjThLgzTSyttcZ0o6XoE4ziigy2003HgAw4AwxnLp7f0jiXyfnd7+PeywSsjx88jAB/FIMYijXMxU+GuPYxh95Oew6xZQwiQMH3Jsgmsog4AhR8dCKLyMQcUMTjwdwsz2sONYCITGg19KsAhT9aQvPsJUDhJ0NXrlHfA0RChAnQ7E+WjnzvC1D44+EuZ7UgMu0CNPvHiw+oAugEAjT7OfiqADISQCYDtR8qqgAyEkBGAshIABkJICMBZCSAjASQkQAywzwZR2Vnu3vuvHv/l3Anw2F5XtOoo4iw4O9jkgijWlCU8OP8Xxow5k7jhmqKBDPucoIxQsCgs9mEKkj/HU44EkBGAshIABkjBAy6sTJhQ2aEgEnGGAFxZ7MJsx8wSAAQPVRTwgcMPIwL0GmoGAlGtaBJRALISAAZCSAjAWQkgIwEkJEAMhJARgLISAAZCSAjAWTG8nDuznam46jYtp1xvGxsLi/rY3/NxCsgOLc34SEpBomnEsx8Ez8sGQf6QIaM+gIZCSAjAWQkgMyj2wcw1vr90D6AjPYBZLQPIKO+QEYCyEgAmYldhqZtudkLLUPJaBlKRstQMuoLZCSAjASQkQAyEkAmgyF/D1cMhyqAjASQCQSoDXGwUvXFrZXKPhYX52HbNlqtFg4Pv2Bj4zUsy0K9foHj4x9YWyvh9vYPjo6+I5+fQaNxg2LxGbLZLA4OPmN6ehqu62J9/RXOzs7hui5KpVXYdqFjvLTQ3oLodzU358C2bQBArfYbhUIBFxeXAADXdbG5+QbNZhOu62Jr6y0ymQyWl1/g+rqBRuMGS0tFOM7s/9F8OM4sfN9HNvu0a7wUYAEp++riWq2OavUbFhbmcX7+6+7vjjOLXC6Hvb1PKBafI5fLYXd3D/n8DE5Pf6JcXoXntVCtfsXU1BRWVl7Ctm1UKvsol0s4OTnF1dVVx3hpIewXtXU4lzx33SZsFURvRRNOR75ahpLpJUBVkAxdufarAEkYLaF5PrQKCi7SG/Pg9J3IUd8DVA2D8WBucfYBqoboRJ6wg2zEJKI3sTvFPxCL4shZjfQmAAAAAElFTkSuQmCC",
  bosque:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAADP0lEQVR4nO2dTU8aURiFz5AuNGXFWsI48aMlNtYITU3qD2htjD+nyy79OY0xTYg708TSWmtMN1qKLlyP4oqAzXTTMSADzjAMZy6eZ0mYCznPfe/XTMB6V/+IEeCNohFDseJc/CTGtY859E46c4gsYxgBCr4/fjahRUQRoODDE1pEJmKDIhoP5ma1Ws1YDYjQBFbDoApQ+KMlMM9+AhR+MvTkGnYOEAkRJEC9P1m68r0vQOGPh7ucNQSR6RSg3j9ePEAVQMcXoN7PwVMFkJEAMhlo+KGiCiAjAWQkgIwEkJEAMhJARgLISAAZCSAT58k4KluX2z2vfZr5QPgm8bBaraZRRxFBwd/HJBFGDUFhwo/yvjRgjICooZoiwRgBk4oRAobtzSZUgRECJhkJICMBZCSAjBECht1YmbAhM0LAJGOMgKi92YTeDxgkAAgfqinhAwYexvnoNFSMBKOGoElEAshIABkJICMBZCSAjASQkQAyEkBGAshIABkJICMBZMbycO7W5XbXUbFtO+P42MhcXNTH/pmJV4B/bm/CQ1IMEhfg93wTb5aMA92QIaNJmIwEkJEAMhJA5tHtAxhr/UFoH0BG+wAy2geQ0SRMRgLISACZiV2Gpm252Q8tQ8loGUpGy1AymoTJSAAZCSAjAWQkgEwGMf8PV8RDFUBGAsj4AjQMcbBS9cOtlcoeFhfnYds22u02Dg6+Yn39DSzLQr1+jqOjn3j1qoTb2784PPyBfH4GjcYNisVnyGaz2N//gunpabiui7W11zg9PYPruiiVVmHbha720kLnEET/VnNzDmzbBgDUan9QKBRwfn4BAHBdFxsbb9FsNuG6LjY33yOTyWB5+QWurxtoNG6wtFSE48z+b82D48zC8zxks0972ksBFpCyny6u1eqoVr9jYWEeZ2e/7153nFnkcjns7n5GsfgcuVwOOzu7yOdncHLyC+XyKlqtNqrVb5iamsLKykvYto1KZQ/lcgnHxye4urrqai8tBP2jtg7nkudutAlaBdGHogmnK18tQ8n0E6AqSIaeXAdVgCSMlsA8H1oF+RdpYh6egR057BygahiOB3OLsg9QNYQndIcdZiMmEf2JPFL8A5Py4kSv6U5uAAAAAElFTkSuQmCC",
  atardecer:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAADP0lEQVR4nO2dz04aURyFz5AuNGXFoiuRceKflthYI5ia1AdobHyZrnyCvo8xTYg708TSWmtMN1qKpg8wiisKNtNNx4AMOMMwnLl4viVhLuR893f/zQSsP++fYQR4o2jEUKw4Fz+Jce1jDr2TzhwiyxhGgILvj59NaBFRBCj48IQWkYnYoIjGg7lZrVYzVgMiNIHVMKgCFP5oCcyznwCFnww9uYadA0RCBAlQ70+WrnzvC1D44+EuZw1BZDoFqPePFw9QBdDxBaj3c/BUAWQkgEwGGn6oqALISAAZCSAjAWQkgIwEkJEAMhJARgLIxHkyjoq3M9vzmvXhN+GbxMNqtZpGHUUEBX8fk0QYNQSFCT/K+9KAMQKihmqKBGMETCpGCBi2N5tQBUYImGQkgIwEkJEAMkYIGHZjZcKGzAgBk4wxAqL2ZhN6P2CQACB8qKaEDxh4GOej01AxEowagiYRCSAjAWQkgIwEkJEAMhJARgLISAAZCSAjAWQkgIwEkBnLw7nezmzXUbFtO+P42MhcXtbH/pmJV4B/bm/CQ1IMEhfg93wTb5aMA92QIaNJmIwEkJEAMhJA5tHtAxhr/UFoH0BG+wAy2geQ0SRMRgLISACZiV2Gpm252Q8tQ8loGUpGy1AymoTJSAAZCSAjAWQkgEwGMf8PV8RDFUBGAsj4AjQMcbBS9cOtlco+lpYWYNs22u02Dg8/Y3PzDSzLQr1+gePj71hfL+H29i+Ojr4hn59Bo3GDYvE5stksDg4+YXp6Gq7rYmPjNc7OzuG6LkqlNdh2oau9tNA5BNG/1fy8A9u2AQC12i8UCgVcXFwCAFzXxdbWWzSbTbiui+3td8hkMlhZeYnr6wYajRssLxfhOHP/W/PgOHPwPA/Z7NOe9lKABaTsp4trtTqq1a9YXFzA+fnPu9cdZw65XA57ex9RLL5ALpfD7u4e8vkZnJ7+QLm8hlarjWr1C6amprC6+gq2baNS2Ue5XMLJySmurq662ksLQf+orcO55LkbbYJWQfShaMLpylfLUDL9BKgKkqEn10EVIAmjJTDPh1ZB/kWamIdnYEcOOweoGobjwdyi7ANUDeEJ3WGH2YhJRH8ijxT/AJe54h7lz991AAAAAElFTkSuQmCC",
  oceano:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAADOUlEQVR4nO2dTUsbURiFz4RSlM4qa0PGwY82WKyYSIW666ZY/LEiQtCVFGxaa0XcaNPEXzAa6SIklummI4n5cCaTyZkbz7MMmZtwnvverxkS6+X+BcaAP45GDMWKc/GLGNc+59A76cwhsoxRBCj4wQTZhBYRRYCCD09oEZmIDYpoPJmb1Wo1YzUgQtO3GoZVgMIfL33zHCRA4SdDT65h5wCREP0EqPcnS1e+jwUo/MnwkLOGIDKdAtT7J4sPqALoBALU+zn4qgAyEkAmAw0/VFQBZCSAjASQkQAyEkBGAshIABkJICMBZOI8GUfFPqz2vPbn4wLhm8TDarWaRh1F9Av+MSaJMGoIChN+lPelAWMERA3VFAnGCJhWjBAwam82oQqMEDDNSAAZCSAjAWSMEDDqxsqEDZkRAqYZYwRE7c0m9H7AIAFA+FBNCR8w8DAuQKehYiwYNQRNIxJARgLISAAZCSAjAWQkgIwEkJEAMhJARgLISAAZCSAzkYdz7cNq11Gx47iT+NjIXF/XJv6ZiVdAcG5vwkNSDBIXEPR8E2+WTALdkCGjSZiMBJCRADISQObZ7QMYa/1haB9ARvsAMtoHkNEkTEYCyEgAmaldhqZtuTkILUPJaBlKRstQMpqEyUgAGQkgIwFkJIBMBjH/D1fEQxVARgLIBAI0DHGwUvXDreXyAZaXF+E4DtrtNo6Pv2Jr6wMsy0KtVsfp6U9sbBRxf/8XJyc/kMvNodG4Q6HwGrZt4+joC2ZnZ+F5HjY33+Py8gqe56FYXIfj5LvaSwudQxD9Wy0suHAcBwBQrf5GPp9HvX4NAPA8D9vbn9BsNuF5HnZ2PiOTyWB19S1ubxtoNO6wslKA687/b82H687D933Y9que9lKABaTsp4ur1Roqle9YWlrE1dWvh9dddx7ZbBZ7e/soFN4gm81id3cPudwczs8vUCqto9Vqo1L5hpmZGaytvYPjOCiXD1AqFXF2do6bm5uu9tJCv3/U1uFc8jyMNv1WQfShaMrpylfLUDKDBKgKkqEn12EVIAnjpW+eT62Cgos0MY/O0I4cdg5QNYzGk7lF2QeoGsITusOOshGTiMFEHin+ARvP4iwGpSO6AAAAAElFTkSuQmCC",
  aurora:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAADOUlEQVR4nO2dTU8aURiFz5AuNGU1awnjxI+W2FgjNDWpP6Cx8f90ZfqXjGlC3JkmltZaY7rRUnTZ1VVcUbCZbooBGXAGGM5cPM+SMBdynvver5mA8/v9H4yBYByNWIozysVPRrj2MYfeSWcOsWUMI0DB96edTWQRcQQo+OhEFpGJ2aCIx4O5Oc1mY6QGRGRCq2FQBSj88RKaZz8BCj8ZenKNOgeIhAgToN6fLF353heg8CfDXc4agsh0ClDvnywBoAqg0xag3s8hUAWQkQAyGWj4oaIKICMBZCSAjASQkQAyEkBGAshIABkJIDPKk3FUzE7vQwbuB/s29U6z2bDqW4cFfx+bRFg1BEUJP8770oA1AuKGaosEawRMK1YIGLY321AFVgiYZiSAjASQkQAyVggYdmNlw4bMCgHTjDUC4vZmG3o/YJEAIHqotoQPWHgY10anoWIsWDUETSMSQEYCyEgAGQkgIwFkJICMBJCRADISQEYCyEgAGQkgM5GHc82O03VU7Hn+JD42NpeXtYl/ZuIV0D63t+EhKQaJC2j3fBtvlkwC3ZAho0mYjASQkQAyEkDm0e0DGGv9QWgfQEb7ADLaB5DRJExGAshIAJmpXYambbnZDy1DyWgZSkbLUDKahMlIABkJICMBZCSATAYj/h+uGA1VABkJINMWoGGIg5OqH24tl/exvLwIz/PQarVwePgZm5tv4DgOarULHB9/x6tXRdze/sXR0TfkcnOo129QKDxDNpvFwcEnzM7OwhiDjY3XODs7hzEGxeI6PC/f1V5a6ByC6N9qYcGH53kAgGr1F/L5PC4uLgEAxhhsbb1Fo9GAMQbb2++QyWSwuvoC19d11Os3WFkpwPfn/7cWwPfnEQQBstmnPe2lAAdI2U8XV6s1VCpfsbS0iPPzn3ev+/48XNfF3t5HFArP4boudnf3kMvN4fT0B0qldTSbLVQqXzAzM4O1tZfwPA/l8j5KpSJOTk5xdXXV1V5aCPtHbR3OJc/daBO2CqIPRVNOV75ahpLpJ0BVkAw9uQ6qAEkYL6F5PrQKal+kiXl4BnbkqHOAqmE4Hswtzj5A1RCdyB12mI2YRPQn9kjxDzX44vYKYVDnAAAAAElFTkSuQmCC",
  fresa:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAADP0lEQVR4nO2dz0obURyFz4RSlGaVtSHj4J82WKyYSIVKVy6KxUfo0ofqY4gUgjsp2LTWinSjTaNPMBrpIkws001HEjOJM5lMTm483zJkbsL57u/+myGx/rz9gCHgD6MRQ7GSXPwkwbWPOfR22nOILWMQAQq+N0E2kUXEEaDgoxNZRCZmgyIeD+ZmeV4zUQMiMqHV0K8CFP5wCc2zlwCFnw5duUadA0RKhAlQ70+XjnzvC1D4o+EuZw1BZNoFqPePFh9QBdAJBKj3c/BVAWQkgEwGGn6oqALISAAZCSAjAWQkgIwEkJEAMhJARgLIJHkyjoq3udP12tP9j4RvkgzL85pGHUWEBX8fk0QYNQRFCT/O+8YBYwTEDdUUCcYImFSMEDBobzahCowQMMlIABkJICMBZIwQMOjGyoQNmRECJhljBMTtzSb0fsAgAUD0UE0JHzDwMC5Ap6FiKBg1BE0iEkBGAshIABkJICMBZCSAjASQkQAyEkBGAshIABkJIDOSh3O9zZ2Oo2LbdkbxsbG5vKyP/DNTr4Dg3N6Eh6QYpC4g6Pkm3iwZBbohQ0aTMBkJICMBZCSAzKPbBzDW+v3QPoCM9gFktA8go0mYjASQkQAyE7sMHbflZi+0DCWjZSgZLUPJaBImIwFkJICMBJCRADIZJPw/XJEMVQAZCSATCNAwxMEaqx9urVT2sbg4D9u20Wq1cHj4BRsbb2BZFur1Cxwf/8DaWgm3t39xdPQd+fwMGo0bFIvPkc1mcXDwGdPT03BdF+vrr3F2dg7XdVEqrcK2Cx3tjQvtQxD9W83NObBtGwBQq/1GoVDAxcUlAMB1XWxtvUOz2YTrutjefo9MJoPl5Ze4vm6g0bjB0lIRjjP7vzUfjjML3/eRzT7ram8MsIAx++niWq2OavUbFhbmcX7+6+51x5lFLpfD3t4nFIsvkMvlsLu7h3x+BqenP1Eur8LzWqhWv2JqagorK69g2zYqlX2UyyWcnJzi6uqqo71xIewftXU4lz53o03YKog+FE04HflqGUqmlwBVQTp05dqvAiRhuITm+dAqKLhIE/Pg9O3IUecAVcNgPJhbnH2AqiE6kTvsIBsxiehN7JHiHwIw4i2zH6kxAAAAAElFTkSuQmCC",
  arena:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAADPUlEQVR4nO2dz04aURyFz5Cm0ZS4YC1hmPinJTbWCKYm9QEaG1+nK1d9I2OaEHemiaW11phusBR8glFcEbCZbjoGZMAZhuFw8XxLwlzI+e7v/psJWNWPzzEGvHE0YihWnIufxbj2KYfeTXcOkWWMIkDBD8bPJrSIKAIUfHhCi0hFbFBE49HcrHa7FasBEZrAahhWAQp/vATmOUiAwk+GvlzDzgEiIYIEqPcnS0++DwUo/Mlwn7OGIDLdAtT7J4sHqALo+ALU+zl4qgAyEkAmBQ0/VFQBZCSAjASQkQAyEkBGAshIABkJICMBZOI8GUelsb/Q91r+0y3hm8TDardbRh1FBAX/EJNEGDUEhQk/yvumAWMERA3VFAnGCJhVjBAwam82oQqMEDDLSAAZCSAjAWSMEDDqxsqEDZkRAmYZYwRE7c0m9H7AIAFA+FBNCR8w8DDOR6ehYiwYNQTNIhJARgLISAAZCSAjAWQkgIwEkJEAMhJARgLISAAZCSAzkYdzG/sLPUfFtu1M4mMjc3VVn/hnJl4B/rm9CQ9JMUhcgN/zTbxZMgl0Q4aMJmEyEkBGAshIAJkntw9grPWHoX0AGe0DyGgfQEaTMBkJICMBZGZ2GTpty81BaBlKRstQMlqGktEkTEYCyEgAGQkgIwFkUoj5f7giHqoAMhJAxhegYYiDNVU/3FouH2F1dRm2baPT6eDk5Ct2dt7BsizU6w2cnf3E1lYRd3d/cXr6A9nsIprNWxQKL5FOp3F8/AXz8/NwXRfb229RrV7CdV0Ui5uw7VxPe9NC9xBE/1ZLSw5s2wYA1Gp/kMvl0GhcAQBc18Xu7nu0Wi24rou9vQ9IpVJYX3+Nm5smms1brK0V4Dj5/615cJw8PM9DOv2ir70pwAKm7KeLa7U6KpXvWFlZxuXl7/vXHSePTCaDw8PPKBReIZPJ4ODgENnsIi4ufqFU2kS73UGl8g1zc3PY2HgD27ZRLh+hVCri/PwC19fXPe1NC0H/qK3DueS5H22CVkH0oWjG6clXy1AygwSoCpKhL9dhFSAJ4yUwz8dWQf5FmphHZ2hHDjsHqBpG49HcouwDVA3hCd1hR9mIScRgIo8U/wA8eOHyBcnEUQAAAABJRU5ErkJggg==",
};
const CART_ICON = ICONS_BY_TEMA["claro"];

const TEMAS = {
  claro: {
    nombre:"☀️ Claro", bg:"#f0f4f8", card:"#ffffff", header:"#ffffff",
    border:"#e2e8f0", text:"#1a2332", textSub:"#94a3b8", textMid:"#475569",
    accent:"#0ea5e9", accentDark:"#0284c7", inputBg:"#ffffff", chipBg:"#ffffff",
    chipText:"#475569", compradoBg:"#f8fafc", shadow:"rgba(0,0,0,0.06)",
    accentShadow:"rgba(14,165,233,0.35)", progressBg:"#e2e8f0",
    menuBg:"#ffffff", overlay:"rgba(0,0,0,0.18)",
  },
  oscuro: {
    nombre:"🌙 Oscuro", bg:"#1e1e2e", card:"#2a2a3e", header:"#252535",
    border:"#3a3a52", text:"#e2e0f0", textSub:"#9090b8", textMid:"#b8b6d4",
    accent:"#a78bfa", accentDark:"#7c3aed", inputBg:"#2a2a3e", chipBg:"#2a2a3e",
    chipText:"#c4c2e0", compradoBg:"#232333", shadow:"rgba(0,0,0,0.2)",
    accentShadow:"rgba(167,139,250,0.3)", progressBg:"#3a3a52",
    menuBg:"#252535", overlay:"rgba(0,0,0,0.4)",
  },
  bosque: {
    nombre:"🌿 Bosque", bg:"#0d1f0f", card:"#142a16", header:"#0f2311",
    border:"#1e4020", text:"#c8f0cb", textSub:"#6ea870", textMid:"#9dd49f",
    accent:"#4ade80", accentDark:"#16a34a", inputBg:"#142a16", chipBg:"#1a3a1c",
    chipText:"#9dd49f", compradoBg:"#0f1f11", shadow:"rgba(0,0,0,0.3)",
    accentShadow:"rgba(74,222,128,0.35)", progressBg:"#1e3a20",
    menuBg:"#0f2311", overlay:"rgba(0,0,0,0.5)",
  },
  atardecer: {
    nombre:"🌅 Atardecer", bg:"#1a0a00", card:"#2d1200", header:"#250f00",
    border:"#4a2000", text:"#ffe4c4", textSub:"#c4824a", textMid:"#e8b080",
    accent:"#f97316", accentDark:"#c2410c", inputBg:"#2d1200", chipBg:"#3a1800",
    chipText:"#e8b080", compradoBg:"#231000", shadow:"rgba(0,0,0,0.4)",
    accentShadow:"rgba(249,115,22,0.4)", progressBg:"#3a1800",
    menuBg:"#250f00", overlay:"rgba(0,0,0,0.55)",
  },
  oceano: {
    nombre:"🌊 Océano", bg:"#020b18", card:"#061a30", header:"#041525",
    border:"#0a2d4a", text:"#b8e4ff", textSub:"#4a90b8", textMid:"#7ab8d8",
    accent:"#06b6d4", accentDark:"#0891b2", inputBg:"#061a30", chipBg:"#0a2240",
    chipText:"#7ab8d8", compradoBg:"#041020", shadow:"rgba(0,0,0,0.4)",
    accentShadow:"rgba(6,182,212,0.4)", progressBg:"#0a2a40",
    menuBg:"#041525", overlay:"rgba(0,0,0,0.55)",
  },
  aurora: {
    nombre:"🌌 Aurora", bg:"#080012", card:"#120020", header:"#0e0018",
    border:"#2a0045", text:"#f0d0ff", textSub:"#9060b8", textMid:"#c090e0",
    accent:"#e879f9", accentDark:"#a21caf", inputBg:"#120020", chipBg:"#1a0030",
    chipText:"#c090e0", compradoBg:"#0a0015", shadow:"rgba(0,0,0,0.5)",
    accentShadow:"rgba(232,121,249,0.4)", progressBg:"#200038",
    menuBg:"#0e0018", overlay:"rgba(0,0,0,0.6)",
  },
  fresa: {
    nombre:"🍓 Fresa", bg:"#1a0008", card:"#2d0012", header:"#250010",
    border:"#4a0020", text:"#ffd0dc", textSub:"#c04060", textMid:"#e07090",
    accent:"#f43f5e", accentDark:"#be123c", inputBg:"#2d0012", chipBg:"#3a0018",
    chipText:"#e07090", compradoBg:"#1f000e", shadow:"rgba(0,0,0,0.4)",
    accentShadow:"rgba(244,63,94,0.4)", progressBg:"#3a0020",
    menuBg:"#250010", overlay:"rgba(0,0,0,0.55)",
  },
  arena: {
    nombre:"🏜️ Arena", bg:"#f5f0e8", card:"#fffdf8", header:"#fffdf8",
    border:"#e8dfc8", text:"#3d2e1a", textSub:"#a89070", textMid:"#7a6048",
    accent:"#d97706", accentDark:"#b45309", inputBg:"#fffdf8", chipBg:"#fffdf8",
    chipText:"#7a6048", compradoBg:"#f8f4ec", shadow:"rgba(0,0,0,0.06)",
    accentShadow:"rgba(217,119,6,0.35)", progressBg:"#ede8d8",
    menuBg:"#fffdf8", overlay:"rgba(0,0,0,0.15)",
  },
};

const CATEGORIAS = {
  lacteos:   { emoji:"🥛", label:"Lácteos",   color:"#3b82f6" },
  carnes:    { emoji:"🥩", label:"Carnes",     color:"#ef4444" },
  charcuteria:{ emoji:"🍖", label:"Charcutería", color:"#dc2626" },
  pescados:  { emoji:"🐟", label:"Pescados",   color:"#06b6d4" },
  marisco:   { emoji:"🦐", label:"Marisco",    color:"#0891b2" },
  verduras:  { emoji:"🥦", label:"Verduras",   color:"#22c55e" },
  frutas:    { emoji:"🍎", label:"Frutas",     color:"#f43f5e" },
  legumbres: { emoji:"🫘", label:"Legumbres",  color:"#f59e0b" },
  especias:  { emoji:"🧂", label:"Especias",   color:"#eab308" },
  panaderia: { emoji:"🍞", label:"Panadería",  color:"#f97316" },
  despensa:  { emoji:"🫙", label:"Despensa",   color:"#a855f7" },
  congelados:{ emoji:"🧊", label:"Congelados", color:"#38bdf8" },
  limpieza:  { emoji:"🧹", label:"Limpieza",   color:"#0ea5e9" },
  higiene:   { emoji:"🧴", label:"Higiene",    color:"#d946ef" },
  bebidas:   { emoji:"🥤", label:"Bebidas",    color:"#06b6d4" },
  otros:     { emoji:"🛒", label:"Otros",      color:"#64748b" },
};

// ── Pasos internos de recetas ────────────────────────────────
const PASOS_BASE = {
  "paella": {
    pasos:[
      {num:1,titulo:"Sofrito base",descripcion:"Calienta aceite de oliva en la paellera a fuego medio. Sofríe el pollo troceado hasta que esté dorado por todos lados. Reserva.",temp:"Fuego medio",utensilio:"Paellera grande",tiempo:"10 min"},
      {num:2,titulo:"Verduras y marisco",descripcion:"En el mismo aceite, sofríe el tomate rallado y el pimiento rojo picado hasta que pierdan el agua. Añade el ajo picado y el pimentón dulce rápidamente para que no se queme.",temp:"Fuego medio-bajo",utensilio:"Paellera grande",tiempo:"8 min"},
      {num:3,titulo:"Arroz y caldo",descripcion:"Añade el arroz bomba y nacaréalo 2 minutos. Incorpora el caldo caliente (doble de caldo que de arroz). Añade el azafrán disuelto en un poco de caldo caliente. Coloca el pollo reservado.",temp:"Fuego fuerte al inicio, luego medio",utensilio:"Paellera grande",tiempo:"18-20 min"},
      {num:4,titulo:"Marisco",descripcion:"A los 10 minutos de cocción, coloca las gambas y los mejillones en la superficie. No remuevas más el arroz.",temp:"Fuego medio",utensilio:"Paellera grande",tiempo:"8 min"},
      {num:5,titulo:"Socarrat",descripcion:"Los últimos 2 minutos sube el fuego a tope para formar el socarrat (costra dorada del fondo). Cubre con papel de periódico o un paño limpio y deja reposar.",temp:"Fuego fuerte y luego reposo",utensilio:"Paellera grande",tiempo:"5 min reposo"},
    ],
    consejo:"El secreto está en no remover el arroz una vez añadido el caldo. El socarrat del fondo es lo más codiciado."
  },
  "tortilla de patatas": {
    pasos:[
      {num:1,titulo:"Patatas y cebolla",descripcion:"Pela y corta las patatas en láminas finas. Pica la cebolla. Fríe todo en abundante aceite a fuego lento hasta que las patatas estén tiernas pero no crujientes.",temp:"Fuego bajo (140°C)",utensilio:"Sartén honda",tiempo:"20-25 min"},
      {num:2,titulo:"Escurrir y batir",descripcion:"Escurre bien el aceite de patatas y cebolla. Bate los huevos en un bol grande con sal. Mezcla las patatas calientes con el huevo batido y deja reposar 5 minutos.",temp:null,utensilio:"Bol grande, colador",tiempo:"5 min reposo"},
      {num:3,titulo:"Primera vuelta",descripcion:"Calienta un poco de aceite en la sartén a fuego medio-alto. Vierte la mezcla y mueve la sartén para que no se pegue. Cuando los bordes estén cuajados pero el centro esté cremoso, es el momento de dar la vuelta.",temp:"Fuego medio-alto",utensilio:"Sartén antiadherente 24cm",tiempo:"3-4 min"},
      {num:4,titulo:"Segunda vuelta",descripcion:"Con un plato plano boca abajo sobre la sartén, da la vuelta de un golpe seguro. Desliza la tortilla de vuelta a la sartén y termina de cuajar el otro lado.",temp:"Fuego medio",utensilio:"Plato plano grande",tiempo:"2-3 min"},
    ],
    consejo:"Para una tortilla jugosa, el centro debe quedar cremoso. Si te gusta muy cuajada, tapa la sartén el último minuto."
  },
  "gazpacho": {
    pasos:[
      {num:1,titulo:"Preparar ingredientes",descripcion:"Lava y trocea los tomates, pepino pelado, pimiento verde, cebolla y ajo. El pan, si usas, remójalo en agua fría 10 minutos y escúrrelo.",temp:null,utensilio:"Tabla y cuchillo",tiempo:"10 min"},
      {num:2,titulo:"Triturar",descripcion:"Pon todos los ingredientes en la batidora o vaso de la túrmix. Añade el aceite de oliva virgen extra, el vinagre y la sal. Tritura a máxima potencia durante 2-3 minutos hasta obtener una textura muy fina.",temp:null,utensilio:"Batidora de vaso o túrmix",tiempo:"3 min"},
      {num:3,titulo:"Colar y rectificar",descripcion:"Pasa por un colador fino apretando bien para eliminar pieles y pepitas. Prueba y ajusta sal, vinagre y aceite al gusto.",temp:null,utensilio:"Colador fino, bol grande",tiempo:"5 min"},
      {num:4,titulo:"Enfriar",descripcion:"Mete en la nevera al menos 2 horas antes de servir. Sirve bien frío con guarnición de pepino, tomate y pimiento picado muy fino, y un hilo de aceite.",temp:"Nevera (4°C)",utensilio:"Bol con tapa",tiempo:"Mínimo 2h"},
    ],
    consejo:"Cuanto más tiempo esté en la nevera, más concentrado y rico estará. Ideal hacerlo el día anterior."
  },
  "fabada": {
    pasos:[
      {num:1,titulo:"Remojar las alubias",descripcion:"La noche anterior, pon las alubias en agua fría abundante. Al día siguiente, escúrrelas.",temp:null,utensilio:"Bol grande",tiempo:"12h en remojo"},
      {num:2,titulo:"Primer hervor",descripcion:"Cubre las alubias con agua fría y lleva a ebullición. Cuando hierva, tira el agua (para eliminar sustancias que provocan gases) y cubre de nuevo con agua fría.",temp:"Fuego fuerte hasta hervir",utensilio:"Olla grande",tiempo:"5 min"},
      {num:3,titulo:"Cocción lenta",descripcion:"Añade el chorizo, morcilla, lacón y tocino enteros. Cocina a fuego muy lento. Asusta el guiso 3 veces durante la cocción añadiendo un chorrito de agua fría para cortar el hervor y conseguir que las alubias queden enteras.",temp:"Fuego muy bajo",utensilio:"Olla grande o puchero de barro",tiempo:"2-2.5h"},
      {num:4,titulo:"Reposar y servir",descripcion:"Retira los embutidos, córtalos en rodajas y vuelve a añadir al guiso. Rectifica de sal. Deja reposar 15 minutos tapado antes de servir.",temp:null,utensilio:"Olla",tiempo:"15 min reposo"},
    ],
    consejo:"Nunca remuevas la fabada con cuchara, agita suavemente la olla para que no se rompan las alubias."
  },
  "lentejas": {
    pasos:[
      {num:1,titulo:"Sofrito",descripcion:"En una cazuela con aceite, sofríe la cebolla picada, el ajo, la zanahoria y el pimiento a fuego medio hasta que estén blandos.",temp:"Fuego medio",utensilio:"Cazuela",tiempo:"10 min"},
      {num:2,titulo:"Añadir tomate y especias",descripcion:"Incorpora el tomate triturado, el pimentón dulce y el laurel. Sofríe 3 minutos.",temp:"Fuego medio",utensilio:"Cazuela",tiempo:"3 min"},
      {num:3,titulo:"Lentejas y chorizo",descripcion:"Añade las lentejas (sin remojar previo si son pardinas), el chorizo troceado, las patatas en cubos y cubre con agua o caldo. Lleva a ebullición.",temp:"Fuego fuerte hasta hervir",utensilio:"Cazuela",tiempo:"5 min"},
      {num:4,titulo:"Cocción",descripcion:"Baja el fuego y cocina a fuego medio-bajo hasta que las lentejas estén tiernas. Añade agua si es necesario. Rectifica de sal.",temp:"Fuego medio-bajo",utensilio:"Cazuela",tiempo:"30-35 min"},
    ],
    consejo:"Si añades un chorrito de vinagre al final, realza todos los sabores del guiso."
  },
  "croquetas": {
    pasos:[
      {num:1,titulo:"Bechamel",descripcion:"Derrite la mantequilla en una sartén. Añade la harina y cocina removiendo 2 minutos hasta que tenga olor a nuez (roux). Incorpora la leche caliente poco a poco sin parar de remover con varillas para evitar grumos.",temp:"Fuego medio",utensilio:"Sartén, varillas",tiempo:"15 min"},
      {num:2,titulo:"Incorporar relleno",descripcion:"Cuando la bechamel esté espesa, añade el jamón picado fino. Cocina 5 minutos más removiendo. Salpimienta y añade nuez moscada. La masa debe despegarse de las paredes.",temp:"Fuego medio-bajo",utensilio:"Sartén honda",tiempo:"5 min"},
      {num:3,titulo:"Enfriar la masa",descripcion:"Extiende la masa en una fuente untada con mantequilla. Cubre con film a piel (tocando la masa) para que no forme costra. Deja enfriar y mete en la nevera.",temp:"Nevera (4°C)",utensilio:"Fuente, film transparente",tiempo:"Mínimo 3h"},
      {num:4,titulo:"Formar y empanar",descripcion:"Con dos cucharas o las manos húmedas, forma las croquetas. Pasa por huevo batido y pan rallado. Puedes congelarlas en este punto.",temp:null,utensilio:"Manos, plato hondo",tiempo:"20 min"},
      {num:5,titulo:"Freír",descripcion:"Fríe en aceite abundante bien caliente hasta que estén doradas por todos lados. No amontones más de 4-5 a la vez para no bajar la temperatura del aceite.",temp:"180°C",utensilio:"Sartén honda o freidora",tiempo:"3-4 min por tanda"},
    ],
    consejo:"El secreto es la bechamel bien cocinada y fría. Si se rompen al freír, es que el aceite no estaba suficientemente caliente."
  },
  "pasta carbonara": {
    pasos:[
      {num:1,titulo:"Preparar la salsa",descripcion:"Bate los huevos con el queso parmesano rallado y pimienta negra abundante. Esta mezcla es la salsa; no la calientes nunca directamente.",temp:null,utensilio:"Bol",tiempo:"5 min"},
      {num:2,titulo:"Cocinar el bacon",descripcion:"Sin aceite, cocina el bacon o guanciale a fuego medio hasta que esté crujiente y haya soltado su grasa. Reserva con su grasa.",temp:"Fuego medio",utensilio:"Sartén",tiempo:"8 min"},
      {num:3,titulo:"Cocer la pasta",descripcion:"Cuece los espaguetis en agua con sal (sin aceite) siguiendo las instrucciones. Reserva un vaso de agua de cocción antes de escurrir.",temp:"Agua hirviendo",utensilio:"Olla grande",tiempo:"Según paquete"},
      {num:4,titulo:"Montar la carbonara",descripcion:"Mezcla la pasta escurrida con la grasa del bacon. Apaga el fuego. Añade la mezcla de huevo y queso y remueve rápidamente. Añade agua de cocción poco a poco hasta conseguir una salsa cremosa que envuelva la pasta. El calor residual cuajará el huevo sin hacerlo tortilla.",temp:"Fuera del fuego (calor residual)",utensilio:"Olla o sartén grande",tiempo:"3 min"},
    ],
    consejo:"¡Nunca nata! La carbonara original no lleva nata. El secreto es el agua de cocción con almidón."
  },
  "pollo al ajillo": {
    pasos:[
      {num:1,titulo:"Marcar el pollo",descripcion:"Salpimienta el pollo troceado. En una cazuela con aceite bien caliente, dora los trozos por todos los lados hasta que tengan color dorado. Retira y reserva.",temp:"Fuego fuerte",utensilio:"Cazuela o sartén honda",tiempo:"10-12 min"},
      {num:2,titulo:"Sofrito de ajo",descripcion:"En el mismo aceite a fuego medio, añade los ajos enteros con piel y las hierbas (romero, laurel). Sofríe hasta que el ajo esté dorado sin quemarse.",temp:"Fuego medio",utensilio:"Cazuela",tiempo:"3-4 min"},
      {num:3,titulo:"Desglasar con vino",descripcion:"Sube el fuego y añade el vino blanco. Rasca el fondo para soltar todos los jugos caramelizados. Deja evaporar el alcohol 2 minutos.",temp:"Fuego fuerte",utensilio:"Cazuela",tiempo:"2 min"},
      {num:4,titulo:"Cocción final",descripcion:"Reincorpora el pollo, tapa y cocina a fuego medio-bajo hasta que esté tierno y la salsa haya reducido y se haya ligado.",temp:"Fuego medio-bajo",utensilio:"Cazuela tapada",tiempo:"20-25 min"},
    ],
    consejo:"Usar pollo con hueso da mucho más sabor. Acompaña con pan para mojar en la salsa."
  },
  "huevos rotos": {
    pasos:[
      {num:1,titulo:"Freír las patatas",descripcion:"Pela y corta las patatas en gajos o láminas irregulares. Fríe en abundante aceite de oliva a fuego medio hasta que estén doradas y crujientes por fuera y tiernas por dentro.",temp:"160-170°C",utensilio:"Sartén honda",tiempo:"15-20 min"},
      {num:2,titulo:"Escurrir y sazonar",descripcion:"Escurre las patatas sobre papel absorbente y sala generosamente. Coloca en el plato de servir.",temp:null,utensilio:"Papel absorbente",tiempo:"2 min"},
      {num:3,titulo:"Jamón",descripcion:"En la misma sartén con poco aceite, marca brevemente el jamón a fuego fuerte para que coja temperatura sin secarse. Coloca sobre las patatas.",temp:"Fuego fuerte",utensilio:"Sartén",tiempo:"30 seg"},
      {num:4,titulo:"Huevos fritos",descripcion:"Fríe los huevos en aceite bien caliente para que la clara quede burbujeante y rizada. Coloca encima de las patatas y el jamón. Rompe las yemas con un tenedor en el momento de servir.",temp:"Aceite muy caliente (180°C)",utensilio:"Sartén pequeña",tiempo:"1-2 min por huevo"},
    ],
    consejo:"El secreto está en las patatas bien crujientes y la yema del huevo líquida que se mezcla con todo al romperla."
  },
  "salmorejo": {
    pasos:[
      {num:1,titulo:"Remojar el pan",descripcion:"Trocea el pan del día anterior (chapata o pan de pueblo) y remójalo en agua fría 15 minutos. Escurre bien.",temp:null,utensilio:"Bol",tiempo:"15 min"},
      {num:2,titulo:"Triturar",descripcion:"En el vaso de la batidora, coloca los tomates troceados, el pan escurrido, el ajo y la sal. Tritura a máxima potencia 2 minutos.",temp:null,utensilio:"Batidora de vaso",tiempo:"2 min"},
      {num:3,titulo:"Emulsionar con aceite",descripcion:"Con la batidora en marcha, añade el aceite de oliva virgen extra en hilo fino, como si hicieras mayonesa. Así emulsiona y queda cremoso. Añade el vinagre y rectifica de sal.",temp:null,utensilio:"Batidora de vaso",tiempo:"2 min"},
      {num:4,titulo:"Colar y enfriar",descripcion:"Cuela por un colador fino. Mete en la nevera mínimo 2 horas. Sirve con huevo duro picado y jamón por encima.",temp:"Nevera (4°C)",utensilio:"Colador, bol con tapa",tiempo:"Mínimo 2h"},
    ],
    consejo:"Debe quedar más espeso que el gazpacho. Si no emulsiona bien, añade un chorrito más de aceite con la batidora en marcha."
  },
  "patatas bravas": {
    pasos:[
      {num:1,titulo:"Freír las patatas",descripcion:"Pela y corta las patatas en cubos irregulares de 3cm. Fríe en aceite abundante a fuego medio hasta que estén tiernas. Sube el fuego para dorarlas y que queden crujientes por fuera.",temp:"150°C y luego 180°C",utensilio:"Sartén honda o freidora",tiempo:"20 min"},
      {num:2,titulo:"Salsa brava",descripcion:"En un cazo sofríe el ajo en aceite. Añade el tomate frito, pimentón dulce, pimentón picante y un poco de cayena al gusto. Cocina 5 minutos. Tritura si quieres una salsa fina.",temp:"Fuego medio",utensilio:"Cazo pequeño, batidora",tiempo:"5 min"},
      {num:3,titulo:"Alioli (opcional)",descripcion:"Mezcla la mayonesa con un diente de ajo muy picado y unas gotas de limón. Reserva en frío.",temp:null,utensilio:"Bol pequeño",tiempo:"2 min"},
      {num:4,titulo:"Servir",descripcion:"Escurre las patatas, sala y coloca en plato. Vierte la salsa brava caliente por encima. Añade el alioli a puntos por encima. Sirve inmediatamente.",temp:null,utensilio:"Plato de presentación",tiempo:"2 min"},
    ],
    consejo:"La clave son dos fritos: uno a baja temperatura para cocer la patata por dentro, y otro a alta para que quede crujiente."
  },
  "ensaladilla rusa": {
    pasos:[
      {num:1,titulo:"Cocer las verduras",descripcion:"Cuece en agua con sal las patatas peladas y troceadas, las zanahorias y los huevos juntos. Los huevos: 10 minutos. Las verduras: hasta que estén tiernas.",temp:"Agua hirviendo",utensilio:"Olla",tiempo:"20 min"},
      {num:2,titulo:"Enfriar y picar",descripcion:"Enfría todo bajo agua fría. Pela los huevos. Pica en cubos pequeños las patatas, zanahorias y los huevos. Escurre bien los guisantes y el atún.",temp:null,utensilio:"Tabla y cuchillo",tiempo:"10 min"},
      {num:3,titulo:"Mezclar",descripcion:"En un bol grande mezcla las patatas, zanahorias, guisantes, atún escurrido y 3 de los huevos picados. Añade la mayonesa en cantidad generosa y mezcla con cuidado.",temp:null,utensilio:"Bol grande, espátula",tiempo:"5 min"},
      {num:4,titulo:"Decorar y enfriar",descripcion:"Extiende en fuente y alisa la superficie. Decora con el huevo cocido restante en rodajas, aceitunas o más mayonesa. Mete en la nevera.",temp:"Nevera (4°C)",utensilio:"Fuente de presentación",tiempo:"Mínimo 1h"},
    ],
    consejo:"La ensaladilla mejora mucho de un día para otro cuando reposa en la nevera."
  },
  "albóndigas": {
    pasos:[
      {num:1,titulo:"Masa de albóndigas",descripcion:"Mezcla la carne picada con el huevo, ajo y perejil picados, pan rallado, sal y pimienta. Amasa bien y deja reposar 15 minutos en la nevera.",temp:"Nevera",utensilio:"Bol grande",tiempo:"15 min reposo"},
      {num:2,titulo:"Formar y enharinar",descripcion:"Con las manos húmedas, forma bolas del tamaño de una nuez. Pásalas ligeramente por harina sacudiendo el exceso.",temp:null,utensilio:"Plato con harina",tiempo:"10 min"},
      {num:3,titulo:"Dorar",descripcion:"Dora las albóndigas en aceite caliente por todos los lados. No hace falta que estén cocinadas por dentro, solo doradas. Retira y reserva.",temp:"Fuego medio-alto",utensilio:"Sartén",tiempo:"6-8 min"},
      {num:4,titulo:"Salsa de tomate",descripcion:"En la misma sartén, sofríe cebolla y ajo picados. Añade el tomate frito, un poco de caldo y las albóndigas. Cocina a fuego lento tapadas.",temp:"Fuego bajo",utensilio:"Cazuela tapada",tiempo:"20-25 min"},
    ],
    consejo:"Añadir un poco de leche al pan rallado antes de mezclarlo con la carne hace las albóndigas más jugosas."
  },
  "pisto": {
    pasos:[
      {num:1,titulo:"Sofreír la cebolla",descripcion:"Pica la cebolla y el ajo muy finos. Sofríe en aceite de oliva a fuego lento hasta que esté transparente y blanda.",temp:"Fuego lento",utensilio:"Sartén o cazuela ancha",tiempo:"10 min"},
      {num:2,titulo:"Añadir pimientos",descripcion:"Añade los pimientos rojo y verde en cubos pequeños. Sofríe a fuego medio hasta que estén blandos.",temp:"Fuego medio",utensilio:"Sartén",tiempo:"10 min"},
      {num:3,titulo:"Calabacín y berenjena",descripcion:"Incorpora el calabacín y la berenjena en cubos. Sube el fuego para que evaporen el agua. Cuando estén tiernos, baja el fuego.",temp:"Fuego medio-alto, luego bajo",utensilio:"Sartén",tiempo:"12 min"},
      {num:4,titulo:"Tomate y cocción final",descripcion:"Añade el tomate troceado sin piel, un pellizco de azúcar (corta la acidez), sal y pimienta. Cocina a fuego lento destapado hasta que todo esté integrado y haya perdido el agua.",temp:"Fuego muy lento",utensilio:"Sartén",tiempo:"20 min"},
    ],
    consejo:"El pisto mejora mucho de un día para otro. Perfecto como acompañamiento o con huevos rotos por encima."
  },
  "pasta boloñesa": {
    pasos:[
      {num:1,titulo:"Sofrito de verduras",descripcion:"Pica finísimos la cebolla, el apio y la zanahoria (soffritto). Sofríe en aceite y mantequilla a fuego muy lento hasta que estén melosos, sin que cojan color.",temp:"Fuego muy lento",utensilio:"Cazuela amplia",tiempo:"15 min"},
      {num:2,titulo:"Carne",descripcion:"Sube el fuego a máximo. Añade la carne picada en dos o tres tandas para que se dore bien. Rompe los grumos con una cuchara de madera. La carne debe dorarse, no hervir.",temp:"Fuego fuerte",utensilio:"Cazuela",tiempo:"10 min"},
      {num:3,titulo:"Vino y tomate",descripcion:"Añade el vino (blanco o tinto) y deja evaporar. Incorpora el tomate triturado, sal y una pizca de azúcar. Tapa parcialmente.",temp:"Fuego lento",utensilio:"Cazuela",tiempo:"1-2h a fuego lento"},
      {num:4,titulo:"Pasta y servir",descripcion:"Cuece los espaguetis al dente en agua con abundante sal. Mezcla directamente la pasta escurrida con la boloñesa. Sirve con parmesano rallado.",temp:"Agua hirviendo con sal",utensilio:"Olla grande",tiempo:"Según paquete"},
    ],
    consejo:"Cuanto más tiempo cocines la boloñesa a fuego muy lento, más concentrado y rico será el sabor. Mínimo 2 horas."
  },
  "arroz con leche": {
    pasos:[
      {num:1,titulo:"Infusionar la leche",descripcion:"Pon la leche a calentar con la corteza de limón, una rama de canela y una pizca de sal. Cuando hierva, retira del fuego y deja infusionar 10 minutos.",temp:"Fuego medio hasta hervir",utensilio:"Cazo",tiempo:"10 min"},
      {num:2,titulo:"Cocinar el arroz",descripcion:"Cuela la leche sobre el arroz en un cazo. Añade la mitad del azúcar. Cocina a fuego muy lento removiendo constantemente para que no se pegue.",temp:"Fuego muy lento",utensilio:"Cazo de fondo grueso, cuchara de madera",tiempo:"30-35 min"},
      {num:3,titulo:"Cremoso final",descripcion:"Cuando el arroz esté tierno y la mezcla cremosa, añade la mantequilla y el resto del azúcar. Remueve bien.",temp:"Fuego muy lento",utensilio:"Cazo",tiempo:"5 min"},
      {num:4,titulo:"Enfriar y decorar",descripcion:"Sirve en cuencos individuales. Espolvorea canela molida por encima. Puedes tomarlo templado o frío de nevera.",temp:"A temperatura ambiente o nevera",utensilio:"Cuencos",tiempo:null},
    ],
    consejo:"No dejes de remover en ningún momento. El almidón del arroz da la cremosidad característica si se cocina lento y con constancia."
  },


  "ensalada césar": {
    pasos:[
      {num:1,titulo:"Preparar el pollo",descripcion:"Salpimienta las pechugas de pollo. Cocínalas en una sartén con un poco de aceite de oliva a fuego medio-alto, 5-6 minutos por cada lado, hasta que estén doradas y cocinadas por dentro. Deja reposar 5 minutos y córtalas en tiras.",temp:"Fuego medio-alto",utensilio:"Sartén antiadherente",tiempo:"12 min"},
      {num:2,titulo:"Picatostes",descripcion:"Corta el pan en cubos de 1cm. Fríe en aceite con un diente de ajo hasta que estén dorados y crujientes. Escurre en papel absorbente y reserva.",temp:"Fuego medio",utensilio:"Sartén",tiempo:"5 min"},
      {num:3,titulo:"Salsa César",descripcion:"Mezcla en un bol la mayonesa, el ajo muy picado, el zumo de medio limón, el parmesano rallado fino y pimienta negra molida. Remueve bien hasta obtener una salsa homogénea. Ajusta de sal.",temp:null,utensilio:"Bol y varillas",tiempo:"3 min"},
      {num:4,titulo:"Montar la ensalada",descripcion:"Lava y seca bien la lechuga romana. Córtala en trozos grandes. Mezcla con la salsa César hasta que todas las hojas queden bien impregnadas. Añade el pollo en tiras, los picatostes y viruta de parmesano por encima.",temp:null,utensilio:"Bol grande de ensalada",tiempo:"5 min"},
    ],
    consejo:"Sirve inmediatamente después de aliñar para que los picatostes no se ablanden. El secreto está en una salsa César bien equilibrada entre el limón y el parmesano."
  },
  "cocido madrileño": {
    pasos:[
      {num:1,titulo:"Remojar los garbanzos",descripcion:"La noche anterior, pon los garbanzos en abundante agua tibia con sal. Al día siguiente escúrrelos y enjuágalos.",temp:null,utensilio:"Bol grande",tiempo:"12h remojo"},
      {num:2,titulo:"Primera cocción — carnes y garbanzos",descripcion:"Pon en una olla grande agua fría con el pollo, la ternera, el tocino y el hueso de jamón. Cuando rompa a hervir, espuma bien. Añade los garbanzos metidos en una malla o saquito para que no se rompan. Añade sal, zanahoria y nabo. Cocina a fuego lento.",temp:"Fuego lento (90-95°C)",utensilio:"Olla grande o olla exprés",tiempo:"2-3h (45 min en olla exprés)"},
      {num:3,titulo:"Añadir embutidos y verduras",descripcion:"A mitad de cocción añade el chorizo, la morcilla y el tocino veteado. En los últimos 30 minutos añade la patata pelada y la col troceada. Prueba y rectifica de sal.",temp:"Fuego lento",utensilio:"Olla grande",tiempo:"30 min"},
      {num:4,titulo:"Sopa de fideos",descripcion:"Cuela el caldo del cocido y ponlo a hervir en otra olla. Cuece los fideos en el caldo hasta que estén al dente. Esta es la primera vuelta del cocido.",temp:"Fuego fuerte hasta hervir, luego medio",utensilio:"Cazuela mediana",tiempo:"Según paquete de fideos"},
      {num:5,titulo:"Servir en vueltas",descripcion:"Sirve primero la sopa. Luego en una fuente los garbanzos con las verduras. Finalmente las carnes y embutidos cortados en rodajas. Acompaña con salsa de tomate y pimiento.",temp:null,utensilio:"Fuentes de barro o cerámica",tiempo:"10 min presentación"},
    ],
    consejo:"El cocido madrileño se sirve en tres vueltas: primero la sopa, luego los garbanzos con verduras, y finalmente las carnes. Nunca mezcles todo junto."
  },
  "crema de verduras": {
    pasos:[
      {num:1,titulo:"Pochar las verduras",descripcion:"Pica la cebolla y el puerro en juliana. En una olla con aceite de oliva, sofríe a fuego lento hasta que estén transparentes y melosos, sin que cojan color.",temp:"Fuego lento",utensilio:"Olla grande",tiempo:"10 min"},
      {num:2,titulo:"Añadir resto de verduras",descripcion:"Incorpora la calabaza pelada en cubos, la zanahoria en rodajas y la patata pelada en trozos. Sofríe 3 minutos removiendo.",temp:"Fuego medio",utensilio:"Olla grande",tiempo:"3 min"},
      {num:3,titulo:"Cocción con caldo",descripcion:"Cubre con el caldo de verduras caliente. Lleva a ebullición, baja el fuego y cocina hasta que todas las verduras estén muy tiernas.",temp:"Fuego medio-bajo",utensilio:"Olla grande",tiempo:"25-30 min"},
      {num:4,titulo:"Triturar y texturizar",descripcion:"Tritura con la batidora de mano a máxima potencia hasta obtener una crema fina y sin grumos. Añade la nata, mezcla y calienta suavemente. Ajusta de sal. Si queda muy espesa, añade caldo; si queda líquida, reduce a fuego lento.",temp:"Fuego lento",utensilio:"Batidora de mano (túrmix)",tiempo:"5 min"},
      {num:5,titulo:"Servir",descripcion:"Sirve caliente en cuenco hondo. Decora con un hilo de aceite de oliva virgen extra, pipas de calabaza tostadas o nata montada según el gusto.",temp:null,utensilio:"Cuencos hondos",tiempo:"2 min"},
    ],
    consejo:"Para una crema más fina y sedosa, pásala por un colador chino después de triturar. Si usas boniato en lugar de una parte de la calabaza, el sabor es aún más dulce y especial."
  },
  "bacalao al pil pil": {
    pasos:[
      {num:1,titulo:"Desalar el bacalao",descripcion:"Si el bacalao es salado, ponlo en remojo en agua fría 48 horas cambiando el agua cada 12 horas. Guarda el agua del remojo (contiene la gelatina que necesitas para el pil pil).",temp:"Nevera (4°C)",utensilio:"Recipiente amplio",tiempo:"48h remojo"},
      {num:2,titulo:"Confitar el bacalao",descripcion:"Cubre el fondo de una cazuela de barro con aceite de oliva virgen extra. Añade los ajos laminados y las guindillas. Confita a fuego muy muy bajo hasta que los ajos estén dorados. Retira los ajos y guíndillas y reserva.",temp:"60-70°C (fuego mínimo)",utensilio:"Cazuela de barro",tiempo:"10 min"},
      {num:3,titulo:"Cocinar el bacalao",descripcion:"Baja el fuego al mínimo. Añade el bacalao con la piel hacia arriba. Confita 8-10 minutos. No debe hervir el aceite. El bacalao irá soltando su gelatina al aceite.",temp:"Fuego mínimo (70°C máximo)",utensilio:"Cazuela de barro",tiempo:"10 min"},
      {num:4,titulo:"Hacer el pil pil",descripcion:"Retira el bacalao con cuidado. Mueve la cazuela en círculos sobre el fuego, o usa un colador para ir removiendo el aceite en movimientos circulares. La gelatina del bacalao emulsionará con el aceite creando la salsa pil pil cremosa. Reincorpora el bacalao y los ajos.",temp:"Fuego muy lento",utensilio:"Cazuela de barro, colador",tiempo:"5-10 min de movimiento"},
    ],
    consejo:"La clave es la temperatura: nunca por encima de 80°C o la gelatina no emulsionará. El movimiento circular constante es lo que crea la magia del pil pil."
  },
  "pulpo a la gallega": {
    pasos:[
      {num:1,titulo:"Asustar el pulpo",descripcion:"Si el pulpo es fresco, congélalo mínimo 48h y descongélalo para romper las fibras. Lleva a ebullición una olla grande con agua. Sujeta el pulpo por la cabeza y sumérgelo en el agua hirviendo 3 veces (asustarlo) antes de dejarlo dentro. Esto evita que la piel se despegue.",temp:"100°C (agua hirviendo)",utensilio:"Olla muy grande",tiempo:"3 veces 5 seg"},
      {num:2,titulo:"Cocción del pulpo",descripcion:"Cuece el pulpo en el agua hirviendo. Un pulpo de 1kg necesita unos 40 minutos. Comprueba la cocción pinchando con un palillo: debe entrar sin resistencia pero el pulpo no debe deshacerse.",temp:"Agua hirviendo suave (95°C)",utensilio:"Olla grande",tiempo:"35-45 min según tamaño"},
      {num:3,titulo:"Reposar",descripcion:"Apaga el fuego y deja el pulpo reposar dentro del agua de cocción 15 minutos. Luego sácalo y deja enfriar ligeramente sobre una tabla.",temp:null,utensilio:"Tabla de corte",tiempo:"15 min reposo"},
      {num:4,titulo:"Preparar las patatas",descripcion:"Cuece las patatas con piel en agua con sal hasta que estén tiernas. Pélalas y córtalas en rodajas de 1cm. Colócalas en un plato de madera o fuente plana.",temp:"Agua hirviendo",utensilio:"Cazuela, tabla de madera",tiempo:"25 min"},
      {num:5,titulo:"Presentación",descripcion:"Corta el pulpo con tijeras en rodajas de 1-2cm directamente sobre las patatas. Añade sal gorda generosamente, pimentón de La Vera (dulce y/o picante al gusto) y un buen chorro de aceite de oliva virgen extra.",temp:null,utensilio:"Tijeras de cocina, tabla de madera",tiempo:"5 min"},
    ],
    consejo:"Usa pimentón de La Vera, que es ahumado, marca la diferencia. El plato de madera es tradicional y absorbe el exceso de aceite. Sírvelo templado, nunca frío."
  },
  "merluza en salsa verde": {
    pasos:[
      {num:1,titulo:"Preparar el fumet (caldo)",descripcion:"Si tienes espinas de merluza, ponlas a hervir 20 minutos con agua, cebolla y laurel para hacer un fumet casero. Si no, usa caldo de pescado de brick.",temp:"Fuego medio",utensilio:"Cazuela pequeña",tiempo:"20 min"},
      {num:2,titulo:"Base de ajo y harina",descripcion:"En una cazuela baja (preferiblemente de barro) con aceite de oliva, sofríe el ajo muy picado a fuego bajo sin que se dore. Añade la harina y cocina 1 minuto removiendo para hacer el roux.",temp:"Fuego bajo",utensilio:"Cazuela baja de barro",tiempo:"3 min"},
      {num:3,titulo:"Añadir caldo y guisantes",descripcion:"Añade el fumet o caldo de pescado poco a poco, removiendo con varillas para que no haga grumos. Incorpora los guisantes. Cocina a fuego lento removiendo hasta que la salsa espese ligeramente.",temp:"Fuego lento",utensilio:"Cazuela baja, varillas",tiempo:"8 min"},
      {num:4,titulo:"Cocinar la merluza",descripcion:"Añade los lomos de merluza salpimentados con la piel hacia arriba. Cocina tapado a fuego lento, moviendo la cazuela en círculos de vez en cuando para que la gelatina del pescado ligue la salsa.",temp:"Fuego lento (70-80°C)",utensilio:"Cazuela baja tapada",tiempo:"8-10 min"},
      {num:5,titulo:"Perejil y reposo",descripcion:"Apaga el fuego. Añade el perejil muy picado y sacude la cazuela. Deja reposar 2 minutos tapado antes de servir.",temp:null,utensilio:"Cazuela tapada",tiempo:"2 min reposo"},
    ],
    consejo:"Mueve la cazuela en círculos constantemente mientras cocinas el pescado. Ese movimiento es el secreto para que la salsa quede ligada y brillante."
  },
  "migas": {
    pasos:[
      {num:1,titulo:"Preparar el pan",descripcion:"Usa pan del día anterior o de varios días. Desmígalo con las manos en trozos pequeños irregulares. Humedécelo con agua ligeramente (no empapado) y sal. Tapa con un paño húmedo y deja reposar 30 minutos para que el pan absorba la humedad.",temp:null,utensilio:"Bol grande, paño de cocina",tiempo:"30 min reposo"},
      {num:2,titulo:"Freír el chorizo y bacon",descripcion:"En una sartén grande o paellera con aceite de oliva, fríe el chorizo en rodajas y el bacon en tiras a fuego medio-alto. Cuando estén crujientes, retira y reserva dejando la grasa en la sartén.",temp:"Fuego medio-alto",utensilio:"Sartén grande o paellera",tiempo:"8 min"},
      {num:3,titulo:"Dorar el ajo",descripcion:"En la misma grasa, fríe los ajos enteros con piel hasta que estén dorados. Retira y reserva.",temp:"Fuego medio",utensilio:"Sartén grande",tiempo:"3 min"},
      {num:4,titulo:"Miga y migas",descripcion:"Añade el pan humedecido a la sartén a fuego medio-alto. Remueve constantemente con una espátula separando las migas para que no se apelmacen. Añade el pimentón y sigue removiendo. Las migas deben quedar sueltas, doradas y crujientes por fuera.",temp:"Fuego medio-alto",utensilio:"Sartén grande, espátula de madera",tiempo:"15-20 min removiendo"},
      {num:5,titulo:"Incorporar y servir",descripcion:"Reincorpora el chorizo, el bacon y los ajos. Mezcla todo bien y sirve inmediatamente en el centro de la mesa, directamente desde la sartén.",temp:null,utensilio:"Sartén grande",tiempo:"2 min"},
    ],
    consejo:"Las migas se hacen a fuego fuerte removiendo sin parar. Si dejan de moverse se pegan. La clave está en la humedad del pan: húmedo pero no mojado."
  },
  "gazpacho andaluz": {
    pasos:[
      {num:1,titulo:"Preparar ingredientes",descripcion:"Pela y trocea los tomates maduros (mejor pera o rama). Pela el pepino y retira las semillas. Limpia el pimiento verde. Pela la cebolla. Pela el ajo. Si usas pan, remójalo 10 minutos en agua fría.",temp:null,utensilio:"Tabla y cuchillo pelador",tiempo:"10 min"},
      {num:2,titulo:"Triturar en batidora",descripcion:"Coloca en la batidora los tomates, el pepino, el pimiento, la cebolla, el ajo y el pan escurrido. Tritura a máxima potencia durante 3 minutos hasta que no quede ningún trozo.",temp:null,utensilio:"Batidora de vaso potente",tiempo:"3 min"},
      {num:3,titulo:"Añadir aceite y vinagre",descripcion:"Con la batidora en marcha a velocidad media, añade el aceite de oliva virgen extra en hilo fino para que emulsione. Añade el vinagre de jerez o vino, y la sal. Tritura 1 minuto más.",temp:null,utensilio:"Batidora de vaso",tiempo:"1 min"},
      {num:4,titulo:"Colar y enfriar",descripcion:"Pasa por un colador de malla fina apretando bien con una cuchara o espátula para extraer todos los jugos. Desecha el bagazo. Prueba, rectifica de sal y vinagre. Mete en la nevera.",temp:"Nevera (4°C)",utensilio:"Colador fino, bol grande",tiempo:"Mínimo 2h"},
    ],
    consejo:"Los tomates deben estar muy maduros para un sabor intenso. Sírvelo con guarnición de pepino, tomate, pimiento y huevo cocido picados muy finos."
  },
  "bizcocho": {
    pasos:[
      {num:1,titulo:"Preparar el molde y precalentar",descripcion:"Engrasa un molde redondo de 22-24cm con mantequilla y espolvorea con harina. Precalienta el horno.",temp:"180°C (horno convencional) / 160°C (ventilador)",utensilio:"Molde redondo, brocha de cocina",tiempo:"10 min precalentamiento"},
      {num:2,titulo:"Batir huevos y azúcar",descripcion:"Bate los huevos con el azúcar con varillas eléctricas durante 5 minutos a máxima velocidad hasta obtener una mezcla blanquecina, esponjosa y que haya duplicado su volumen.",temp:null,utensilio:"Varillas eléctricas o KitchenAid",tiempo:"5 min"},
      {num:3,titulo:"Incorporar líquidos",descripcion:"Añade el aceite de girasol y la leche a la mezcla anterior mientras sigues batiendo a velocidad media. Incorpora la ralladura de limón o naranja si deseas.",temp:null,utensilio:"Varillas",tiempo:"2 min"},
      {num:4,titulo:"Añadir harina",descripcion:"Tamiza la harina con la levadura química y la sal. Incorpora a la mezcla en tres veces con movimientos envolventes usando una espátula. No batas en exceso para no desarrollar el gluten y que quede esponjoso.",temp:null,utensilio:"Tamizador, espátula de silicona",tiempo:"3 min"},
      {num:5,titulo:"Hornear",descripcion:"Vierte la masa en el molde. Golpea suavemente el molde contra la encimera para eliminar burbujas. Hornea en la parte central del horno. Comprueba la cocción a los 40 minutos pinchando con un palillo: debe salir limpio.",temp:"180°C",utensilio:"Horno, molde redondo 22cm",tiempo:"40-45 min"},
      {num:6,titulo:"Enfriar",descripcion:"Deja enfriar 10 minutos en el molde. Luego desmolda sobre una rejilla y deja enfriar completamente antes de cortar o decorar.",temp:null,utensilio:"Rejilla de enfriamiento",tiempo:"30 min"},
    ],
    consejo:"Nunca abras el horno en los primeros 30 minutos o el bizcocho se hundirá. Si se dora demasiado por arriba, cúbrelo con papel de aluminio los últimos 10 minutos."
  },
  "rabo de toro": {
    pasos:[
      {num:1,titulo:"Marinar (opcional pero recomendado)",descripcion:"Un día antes, marina el rabo con el vino, las verduras troceadas y las especias en la nevera. Esto ablanda la carne y potencia el sabor.",temp:"Nevera (4°C)",utensilio:"Recipiente grande con tapa",tiempo:"12-24h"},
      {num:2,titulo:"Dorar el rabo",descripcion:"Seca bien el rabo con papel de cocina y salpimienta. En una cazuela con aceite bien caliente, dora los trozos por todos lados hasta obtener una costra dorada profunda. Trabaja en tandas para no amontonar. Retira y reserva.",temp:"Fuego fuerte",utensilio:"Cazuela de hierro fundido o barro",tiempo:"15 min"},
      {num:3,titulo:"Sofrito de verduras",descripcion:"En la misma cazuela, sofríe la cebolla, zanahoria, pimiento y ajo picados a fuego medio hasta que estén bien pochados y cojan color.",temp:"Fuego medio",utensilio:"Cazuela",tiempo:"12 min"},
      {num:4,titulo:"Añadir tomate y vino",descripcion:"Incorpora los tomates troceados y sofríe 5 minutos. Sube el fuego y añade el vino tinto. Rasca el fondo para soltar los jugos. Deja reducir a la mitad.",temp:"Fuego fuerte",utensilio:"Cazuela",tiempo:"10 min"},
      {num:5,titulo:"Cocción lenta",descripcion:"Reincorpora el rabo, cubre con caldo y añade el laurel y la pimienta en grano. Tapa y cocina a fuego mínimo. El rabo estará listo cuando la carne se separe del hueso sola.",temp:"90°C (fuego mínimo) o 160°C en horno",utensilio:"Cazuela tapada de hierro fundido",tiempo:"3-4h (90 min en olla exprés)"},
      {num:6,titulo:"Reducir la salsa",descripcion:"Retira el rabo. Tritura la salsa o pásala por el chino. Reduce a fuego vivo si es necesario hasta que tenga consistencia melosa. Rectifica de sal.",temp:"Fuego fuerte para reducir",utensilio:"Batidora, cazo",tiempo:"10 min"},
    ],
    consejo:"Es un plato que mejora mucho de un día para otro. La cocción en olla exprés funciona bien, pero en cazuela de barro tradicional el sabor es incomparable."
  },
  "pollo al horno": {
    pasos:[
      {num:1,titulo:"Preparar el pollo",descripcion:"Limpia el pollo y sécalo bien con papel de cocina. Frota por fuera y por dentro con sal, pimienta y las hierbas. Introduce dentro unas rodajas de limón y cabezas de ajo. Deja marinar 30 minutos si tienes tiempo.",temp:null,utensilio:"Papel de cocina, fuente de horno",tiempo:"30 min marinado (opcional)"},
      {num:2,titulo:"Preparar las patatas",descripcion:"Pela y corta las patatas en gajos. Ponlas en la fuente de horno, salpimienta y riega con aceite. Coloca el pollo encima.",temp:null,utensilio:"Fuente de horno",tiempo:"10 min"},
      {num:3,titulo:"Hornear",descripcion:"Hornea a 200°C los primeros 20 minutos con el pecho hacia abajo para que los jugos bajen. Después dale la vuelta y hornea hasta que esté dorado y la piel crujiente. Riega con los jugos cada 20 minutos.",temp:"200°C",utensilio:"Horno, fuente de horno",tiempo:"60-75 min"},
      {num:4,titulo:"Reposar y servir",descripcion:"Deja reposar el pollo 10 minutos antes de trinchar para que los jugos se redistribuyan. Sirve con las patatas y los jugos del asado.",temp:null,utensilio:"Tabla de trinchar",tiempo:"10 min reposo"},
    ],
    consejo:"Para una piel extra crujiente, los últimos 10 minutos sube la temperatura a 220°C y activa el grill."
  },
  "sopa de fideos": {
    pasos:[
      {num:1,titulo:"Sofrito base",descripcion:"En una olla grande sofríe la cebolla, zanahoria y ajo picados en aceite a fuego medio hasta que estén blandos. Añade el tomate rallado y cocina 3 minutos más.",temp:"Fuego medio",utensilio:"Olla grande",tiempo:"10 min"},
      {num:2,titulo:"Añadir caldo",descripcion:"Incorpora el caldo de pollo caliente. Lleva a ebullición, prueba de sal y baja el fuego.",temp:"Fuego fuerte hasta hervir, luego suave",utensilio:"Olla grande",tiempo:"5 min"},
      {num:3,titulo:"Cocer los fideos",descripcion:"Añade los fideos y cocina según el paquete. Remueve de vez en cuando para que no se peguen.",temp:"Fuego medio",utensilio:"Olla grande",tiempo:"Según paquete (6-8 min)"},
      {num:4,titulo:"Servir",descripcion:"Sirve en cuencos calientes con perejil picado por encima. Acompaña con pan.",temp:null,utensilio:"Cuencos hondos",tiempo:"2 min"},
    ],
    consejo:"Si tienes restos de pollo cocido, añádelos desmenuzados al final para una sopa más completa."
  },
  "macarrones con tomate": {
    pasos:[
      {num:1,titulo:"Sofrito",descripcion:"Sofríe la cebolla y el ajo picados en aceite a fuego medio. Añade la carne picada y desmenuza con una cuchara hasta que pierda el color rosado.",temp:"Fuego medio",utensilio:"Sartén honda",tiempo:"10 min"},
      {num:2,titulo:"Salsa",descripcion:"Añade el tomate frito, sal y orégano. Mezcla bien y cocina a fuego lento tapado 15 minutos.",temp:"Fuego lento",utensilio:"Sartén honda tapada",tiempo:"15 min"},
      {num:3,titulo:"Cocer la pasta",descripcion:"Cuece los macarrones en abundante agua con sal siguiendo las instrucciones del paquete. Escurre reservando un poco de agua de cocción.",temp:"Agua hirviendo",utensilio:"Olla grande",tiempo:"Según paquete"},
      {num:4,titulo:"Mezclar y gratinar",descripcion:"Mezcla la pasta con la salsa. Coloca en una fuente, cubre con queso rallado y gratina en el horno hasta que el queso burbujee y esté dorado.",temp:"Horno grill 200°C",utensilio:"Fuente apta para horno",tiempo:"5-8 min"},
    ],
    consejo:"El agua de cocción con almidón ayuda a ligar la salsa con la pasta. Añade un par de cucharadas al mezclar."
  },
  "revuelto de huevos": {
    pasos:[
      {num:1,titulo:"Preparar ingredientes",descripcion:"Limpia y lamina los champiñones. Pica el jamón en tiras pequeñas. Pela y lamina los ajos.",temp:null,utensilio:"Tabla y cuchillo",tiempo:"5 min"},
      {num:2,titulo:"Saltear",descripcion:"En una sartén con aceite a fuego medio-alto, saltea los ajos hasta que estén dorados. Añade los champiñones y saltea hasta que pierdan el agua. Incorpora el jamón y mezcla 1 minuto.",temp:"Fuego medio-alto",utensilio:"Sartén antiadherente",tiempo:"8 min"},
      {num:3,titulo:"Revuelto",descripcion:"Baja el fuego al mínimo. Bate los huevos con una pizca de sal y viértelos sobre la sartén. Remueve suavemente con una espátula de goma, recogiendo los huevos del borde hacia el centro. Retira del fuego cuando aún estén ligeramente líquidos — el calor residual terminará de cuajarlos.",temp:"Fuego muy bajo",utensilio:"Sartén, espátula de silicona",tiempo:"2-3 min"},
    ],
    consejo:"El secreto del revuelto perfecto es el fuego bajo y no sobrecocinarlo. Debe quedar cremoso, nunca seco."
  },
  "arroz con pollo": {
    pasos:[
      {num:1,titulo:"Dorar el pollo",descripcion:"Trocea el pollo y salpimienta. Dóralo en aceite caliente por todos los lados hasta que esté bien sellado. Retira y reserva.",temp:"Fuego fuerte",utensilio:"Cazuela amplia",tiempo:"10 min"},
      {num:2,titulo:"Sofrito",descripcion:"En el mismo aceite sofríe la cebolla, pimiento y ajo hasta que estén blandos. Añade el tomate rallado y cocina 5 minutos.",temp:"Fuego medio",utensilio:"Cazuela",tiempo:"10 min"},
      {num:3,titulo:"Arroz y caldo",descripcion:"Añade el arroz y nacaréalo 2 minutos. Incorpora el caldo caliente con el azafrán disuelto y el pimentón. Reincorpora el pollo. No remuevas más.",temp:"Fuego fuerte hasta hervir, luego medio",utensilio:"Cazuela amplia",tiempo:"18-20 min"},
      {num:4,titulo:"Reposar",descripcion:"Apaga el fuego cuando el arroz esté casi seco. Tapa con un paño limpio y deja reposar 5 minutos.",temp:null,utensilio:"Paño de cocina",tiempo:"5 min reposo"},
    ],
    consejo:"El dorado inicial del pollo es fundamental para el sabor. No lo muevas hasta que tenga una costra bien formada."
  },
  "merluza rebozada": {
    pasos:[
      {num:1,titulo:"Preparar el pescado",descripcion:"Limpia los filetes de merluza, sécalos bien con papel y salpimienta. Exprime un poco de limón por encima.",temp:null,utensilio:"Papel de cocina",tiempo:"5 min"},
      {num:2,titulo:"Rebozar",descripcion:"Pasa cada filete primero por harina sacudiendo el exceso, luego por huevo batido con una pizca de sal.",temp:null,utensilio:"Platos hondos",tiempo:"5 min"},
      {num:3,titulo:"Freír",descripcion:"Fríe en aceite de girasol abundante y caliente. No muevas el pescado hasta que veas que el rebozado se ha dorado por abajo. Da la vuelta con cuidado y dora el otro lado.",temp:"180°C",utensilio:"Sartén honda",tiempo:"3-4 min por lado"},
      {num:4,titulo:"Escurrir y servir",descripcion:"Escurre sobre papel absorbente. Sirve inmediatamente con limón y ensalada.",temp:null,utensilio:"Papel absorbente",tiempo:"2 min"},
    ],
    consejo:"El aceite debe estar bien caliente antes de meter el pescado. Si no, el rebozado absorbe aceite y queda blando."
  },
  "garbanzos con espinacas": {
    pasos:[
      {num:1,titulo:"Base de cebolla",descripcion:"Sofríe la cebolla y el ajo muy picados en aceite a fuego lento hasta que estén dorados y melosos.",temp:"Fuego medio-bajo",utensilio:"Cazuela",tiempo:"12 min"},
      {num:2,titulo:"Tomate y especias",descripcion:"Añade el tomate rallado, el pimentón y el comino. Sofríe 5 minutos hasta que se concentre.",temp:"Fuego medio",utensilio:"Cazuela",tiempo:"5 min"},
      {num:3,titulo:"Garbanzos",descripcion:"Incorpora los garbanzos cocidos y escurridos. Añade un poco de agua o caldo si hace falta. Cocina 10 minutos para que absorban los sabores.",temp:"Fuego lento",utensilio:"Cazuela",tiempo:"10 min"},
      {num:4,titulo:"Espinacas",descripcion:"Añade las espinacas frescas o descongeladas. Remueve hasta que se integren y reduzcan. Rectifica de sal.",temp:"Fuego medio",utensilio:"Cazuela",tiempo:"3 min"},
    ],
    consejo:"Un chorrito de vinagre de jerez al final realza todos los sabores. Acompaña con pan para mojar."
  },
  "filete empanado": {
    pasos:[
      {num:1,titulo:"Preparar los filetes",descripcion:"Aplana los filetes con un mazo de cocina o el filo de un cuchillo para que queden del mismo grosor. Salpimenta por ambos lados.",temp:null,utensilio:"Mazo de cocina",tiempo:"3 min"},
      {num:2,titulo:"Empanar",descripcion:"Pasa por harina, luego por huevo batido, y finalmente por pan rallado presionando bien para que se adhiera.",temp:null,utensilio:"Tres platos hondos",tiempo:"5 min"},
      {num:3,titulo:"Freír",descripcion:"Fríe en aceite bien caliente (180°C) hasta que estén dorados por ambos lados. No amontones más de 2 filetes a la vez.",temp:"180°C",utensilio:"Sartén honda",tiempo:"2-3 min por lado"},
      {num:4,titulo:"Escurrir y servir",descripcion:"Escurre sobre papel absorbente. Sirve con un chorro de limón y patatas fritas o ensalada.",temp:null,utensilio:"Papel absorbente",tiempo:"2 min"},
    ],
    consejo:"Para un empanado más crujiente, puedes usar pan rallado grueso o mezclar con parmesano rallado."
  },
  "puchero": {
    pasos:[
      {num:1,titulo:"Arrancar el puchero",descripcion:"Pon las carnes en una olla grande cubiertas de agua fría. Lleva a ebullición y espuma bien. Añade las verduras enteras y el chorizo.",temp:"Fuego fuerte hasta hervir, luego lento",utensilio:"Olla grande",tiempo:"10 min"},
      {num:2,titulo:"Cocción lenta",descripcion:"Baja el fuego y cocina a fuego muy lento. A mitad de cocción añade los garbanzos (remojados la noche anterior). Cocina hasta que todo esté tierno.",temp:"Fuego muy lento (95°C)",utensilio:"Olla grande",tiempo:"2-2.5h"},
      {num:3,titulo:"Sopa de fideos",descripcion:"Cuela el caldo y ponlo a hervir en otra cazuela. Cuece los fideos en él. Esta es la primera vuelta.",temp:"Fuego fuerte hasta hervir, luego medio",utensilio:"Cazuela mediana",tiempo:"Según paquete"},
      {num:4,titulo:"Servir en vueltas",descripcion:"Primero la sopa. Luego en fuente los garbanzos con las verduras. Finalmente las carnes cortadas.",temp:null,utensilio:"Fuentes",tiempo:"10 min"},
    ],
    consejo:"El puchero mejora de un día para otro. Guarda el caldo sobrante — es oro para risottos, sopas y salsas."
  },
  "patatas con costillas": {
    pasos:[
      {num:1,titulo:"Dorar las costillas",descripcion:"Salpimienta las costillas y dóralas en aceite caliente por todos los lados hasta que tengan buen color. Retira y reserva.",temp:"Fuego fuerte",utensilio:"Cazuela",tiempo:"8 min"},
      {num:2,titulo:"Sofrito",descripcion:"En el mismo aceite sofríe la cebolla, pimiento y ajo hasta que estén blandos. Añade el tomate, el pimentón y el laurel.",temp:"Fuego medio",utensilio:"Cazuela",tiempo:"10 min"},
      {num:3,titulo:"Patatas y cocción",descripcion:"Añade las patatas peladas y troceadas (chasca la última parte para que suelten almidón y espesen el caldo). Reincorpora las costillas y cubre con agua. Cocina tapado a fuego medio-bajo.",temp:"Fuego medio-bajo",utensilio:"Cazuela tapada",tiempo:"35-40 min"},
      {num:4,titulo:"Rectificar y reposar",descripcion:"Cuando las patatas estén tiernas y el caldo espeso, rectifica de sal. Deja reposar 5 minutos tapado antes de servir.",temp:null,utensilio:"Cazuela",tiempo:"5 min reposo"},
    ],
    consejo:"El truco de 'chasquiar' las patatas (romper el último trozo en lugar de cortar) libera almidón y espesa el guiso de forma natural."
  },
  "crema de calabacín": {
    pasos:[
      {num:1,titulo:"Pochar las verduras",descripcion:"Pica la cebolla y el ajo. En una olla con aceite, sofríe a fuego lento hasta que estén transparentes.",temp:"Fuego lento",utensilio:"Olla mediana",tiempo:"8 min"},
      {num:2,titulo:"Añadir calabacín",descripcion:"Trocea el calabacín con piel y la patata pelada. Añade a la olla y sofríe 3 minutos removiendo.",temp:"Fuego medio",utensilio:"Olla mediana",tiempo:"3 min"},
      {num:3,titulo:"Cocinar con caldo",descripcion:"Cubre con el caldo caliente. Lleva a ebullición y cocina hasta que el calabacín esté muy tierno.",temp:"Fuego medio-bajo",utensilio:"Olla mediana",tiempo:"20 min"},
      {num:4,titulo:"Triturar",descripcion:"Añade la nata para cocinar y tritura con la batidora a máxima potencia hasta obtener una crema fina. Rectifica de sal. Si queda muy espesa añade un poco más de caldo.",temp:null,utensilio:"Batidora de mano",tiempo:"3 min"},
    ],
    consejo:"La piel del calabacín aporta color verde bonito y nutrientes. No hace falta pelarlos."
  },
  "berberechos al vapor": {
    pasos:[
      {num:1,titulo:"Limpiar los berberechos",descripcion:"Pon los berberechos en agua fría con sal durante 30 minutos para que suelten la arena. Escurre y enjuaga bien.",temp:null,utensilio:"Bol con agua salada",tiempo:"30 min"},
      {num:2,titulo:"Sofrito rápido",descripcion:"En una cazuela grande con un chorrito de aceite, sofríe el ajo laminado a fuego medio hasta que esté dorado. Añade el perejil picado.",temp:"Fuego medio",utensilio:"Cazuela grande",tiempo:"2 min"},
      {num:3,titulo:"Vapor",descripcion:"Sube el fuego al máximo. Añade los berberechos, tapa la cazuela y sacúdela de vez en cuando. Cuando todos estén abiertos, están listos.",temp:"Fuego fuerte",utensilio:"Cazuela grande tapada",tiempo:"3-4 min"},
      {num:4,titulo:"Servir",descripcion:"Sirve inmediatamente con el jugo que han soltado y unas gotas de limón. Los que no se hayan abierto, deséchalos.",temp:null,utensilio:"Plato hondo o cazuelita",tiempo:"1 min"},
    ],
    consejo:"No los cocines en exceso o quedarán gomosos. En cuanto estén abiertos, apaga el fuego."
  },
  "arroz tres delicias": {
    pasos:[
      {num:1,titulo:"Cocer el arroz",descripcion:"Cuece el arroz en abundante agua con sal. Escurre y extiende en una bandeja para que se enfríe y seque. Es muy importante usar arroz del día anterior o frío — el arroz caliente y húmedo no queda bien.",temp:"Agua hirviendo",utensilio:"Olla, bandeja",tiempo:"Según paquete + 1h enfriado"},
      {num:2,titulo:"Huevo revuelto",descripcion:"En un wok o sartén grande con aceite caliente, cuaja los huevos batidos removiendo rápidamente para que queden en trocitos pequeños. Retira y reserva.",temp:"Fuego fuerte",utensilio:"Wok o sartén grande",tiempo:"2 min"},
      {num:3,titulo:"Verduras y jamón",descripcion:"En el mismo wok con un poco más de aceite, saltea la zanahoria en dados pequeños. Añade los guisantes y el jamón cocido troceado.",temp:"Fuego fuerte",utensilio:"Wok",tiempo:"4 min"},
      {num:4,titulo:"Incorporar arroz y soja",descripcion:"Añade el arroz frío y saltea removiendo constantemente con la espátula para que se caliente y suelten los granos. Incorpora el huevo y la salsa de soja. Mezcla bien y rectifica.",temp:"Fuego muy fuerte",utensilio:"Wok, espátula",tiempo:"4 min"},
    ],
    consejo:"El fuego muy fuerte y el arroz frío son los dos secretos. Con arroz caliente y recién cocido queda apelmazado."
  },
  "judías verdes con jamón": {
    pasos:[
      {num:1,titulo:"Cocer las judías",descripcion:"Limpia las judías verdes quitando los hilos y córtalas. Cuécelas en agua hirviendo con sal hasta que estén tiernas pero no blandas. Escurre y reserva.",temp:"Agua hirviendo",utensilio:"Olla",tiempo:"10-12 min"},
      {num:2,titulo:"Sofrito",descripcion:"En una sartén con aceite, sofríe el ajo laminado a fuego medio. Antes de que se dore del todo añade el tomate troceado y cocina 5 minutos.",temp:"Fuego medio",utensilio:"Sartén",tiempo:"8 min"},
      {num:3,titulo:"Incorporar judías y jamón",descripcion:"Añade las judías escurridas y el jamón serrano en tiras. Saltea todo junto 3-4 minutos para que se integren los sabores. Rectifica de sal.",temp:"Fuego medio-alto",utensilio:"Sartén",tiempo:"4 min"},
    ],
    consejo:"No sobrecocines las judías — deben quedar al dente. Si las cueces con antelación, enfríalas rápidamente en agua con hielo para que mantengan el color verde."
  },
  "salmón a la plancha": {
    pasos:[
      {num:1,titulo:"Preparar el salmón",descripcion:"Seca bien los filetes con papel de cocina. Salpimenta y añade un chorrito de aceite. Deja atemperar 15 minutos fuera de la nevera.",temp:null,utensilio:"Papel de cocina",tiempo:"15 min"},
      {num:2,titulo:"Calentar la plancha",descripcion:"Calienta la plancha o sartén de fondo grueso a fuego fuerte hasta que humee ligeramente. No añadas aceite extra — el del propio salmón es suficiente.",temp:"Fuego muy fuerte",utensilio:"Plancha o sartén de hierro",tiempo:"2 min calentamiento"},
      {num:3,titulo:"Cocinar",descripcion:"Coloca el salmón con la piel hacia abajo. Presiona suavemente los primeros 30 segundos para que la piel no se curve. Cocina 4 minutos sin moverlo — la piel quedará crujiente. Da la vuelta y cocina 2 minutos más. El centro puede quedar ligeramente rosado.",temp:"Fuego fuerte",utensilio:"Plancha",tiempo:"6 min total"},
      {num:4,titulo:"Servir",descripcion:"Sirve inmediatamente con limón, perejil picado y un chorrito de aceite de oliva crudo.",temp:null,utensilio:"Plato caliente",tiempo:"1 min"},
    ],
    consejo:"El salmón no necesita mucha cocción. Si el centro queda rosado está en su punto óptimo — jugoso y sabroso."
  },
  "tortilla de espinacas": {
    pasos:[
      {num:1,titulo:"Preparar las espinacas",descripcion:"Si son frescas, lávalas y sécalas. Sofríe el ajo laminado en aceite y añade las espinacas. Cocina hasta que reduzcan completamente y suelten toda el agua. Escurre bien y deja enfriar.",temp:"Fuego medio",utensilio:"Sartén",tiempo:"8 min"},
      {num:2,titulo:"Mezcla",descripcion:"Bate los huevos con sal en un bol. Añade las espinacas bien escurridas y la cebolla pochada. Mezcla bien.",temp:null,utensilio:"Bol",tiempo:"3 min"},
      {num:3,titulo:"Primera vuelta",descripcion:"Calienta una sartén antiadherente con un poco de aceite. Vierte la mezcla y cuaja a fuego medio hasta que los bordes estén hechos pero el centro aún cremoso.",temp:"Fuego medio",utensilio:"Sartén antiadherente 22cm",tiempo:"4 min"},
      {num:4,titulo:"Dar la vuelta",descripcion:"Con un plato plano da la vuelta y termina de cuajar el otro lado al gusto.",temp:"Fuego medio",utensilio:"Plato plano",tiempo:"2-3 min"},
    ],
    consejo:"Escurrir muy bien las espinacas es fundamental — si sueltan agua durante la cocción, la tortilla no cuajará bien."
  },
  "pollo en salsa": {
    pasos:[
      {num:1,titulo:"Sellar el pollo",descripcion:"Salpimienta las pechugas. Dóralas en aceite caliente por ambos lados hasta que estén bien selladas. Retira y reserva.",temp:"Fuego fuerte",utensilio:"Cazuela",tiempo:"6 min"},
      {num:2,titulo:"Sofrito",descripcion:"En el mismo aceite sofríe la cebolla y el ajo picados. Añade el pimiento en tiras y cocina hasta que estén blandos.",temp:"Fuego medio",utensilio:"Cazuela",tiempo:"10 min"},
      {num:3,titulo:"Salsa",descripcion:"Incorpora el tomate frito y el laurel. Mezcla bien y cocina 3 minutos. Vuelve a poner el pollo encima de la salsa.",temp:"Fuego medio",utensilio:"Cazuela",tiempo:"3 min"},
      {num:4,titulo:"Cocción tapada",descripcion:"Tapa y cocina a fuego lento hasta que el pollo esté muy tierno. Si la salsa queda muy espesa, añade un chorrito de agua. Rectifica de sal.",temp:"Fuego lento",utensilio:"Cazuela tapada",tiempo:"25-30 min"},
    ],
    consejo:"Puedes triturar la salsa al final para que quede más fina. Acompaña con arroz blanco para aprovecharla bien."
  },
  "verduras al horno": {
    pasos:[
      {num:1,titulo:"Preparar las verduras",descripcion:"Lava y trocea todas las verduras en tamaños similares para que se cocinen al mismo tiempo. El corte en dados de 2-3cm es lo ideal.",temp:null,utensilio:"Tabla y cuchillo",tiempo:"10 min"},
      {num:2,titulo:"Aliñar",descripcion:"Extiende las verduras en una bandeja de horno grande sin amontonar. Riega con aceite de oliva generosamente, añade sal, tomillo y los ajos enteros con piel.",temp:null,utensilio:"Bandeja de horno grande",tiempo:"5 min"},
      {num:3,titulo:"Hornear",descripcion:"Hornea a 200°C removiendo a mitad de la cocción. Las verduras deben quedar tiernas por dentro y ligeramente caramelizadas por fuera.",temp:"200°C",utensilio:"Horno, bandeja",tiempo:"35-40 min"},
      {num:4,titulo:"Gratinar (opcional)",descripcion:"Los últimos 5 minutos sube a 220°C con grill para que cojan más color y caramelicen.",temp:"220°C grill",utensilio:"Horno",tiempo:"5 min"},
    ],
    consejo:"No amontones las verduras o soltarán vapor y quedarán cocidas en lugar de asadas. Usa dos bandejas si hace falta."
  },
  "espaguetis a la marinera": {
    pasos:[
      {num:1,titulo:"Abrir los mejillones",descripcion:"En una cazuela con un poco de agua al vapor, abre los mejillones. Reserva el caldo colado que suelten — tiene mucho sabor.",temp:"Fuego fuerte tapado",utensilio:"Cazuela tapada",tiempo:"4 min"},
      {num:2,titulo:"Sofrito",descripcion:"En una sartén grande sofríe el ajo laminado en aceite. Añade los calamares en anillas y saltea 3 minutos. Incorpora el tomate triturado y cocina 8 minutos.",temp:"Fuego medio",utensilio:"Sartén honda",tiempo:"12 min"},
      {num:3,titulo:"Marisco",descripcion:"Añade las gambas y los mejillones. Incorpora el caldo de los mejillones. Cocina 3 minutos.",temp:"Fuego medio",utensilio:"Sartén honda",tiempo:"3 min"},
      {num:4,titulo:"Pasta y mezclar",descripcion:"Cuece los espaguetis en agua con sal al dente. Escurre y mezcla directamente en la sartén con la salsa. Añade perejil picado.",temp:"Agua hirviendo",utensilio:"Olla grande, sartén",tiempo:"Según paquete"},
    ],
    consejo:"El caldo de los mejillones es el secreto — concentra todo el sabor del mar. No lo tires nunca."
  },
  "lomo a la plancha": {
    pasos:[
      {num:1,titulo:"Preparar el lomo",descripcion:"Saca los filetes de la nevera 15 minutos antes. Salpimenta y unta con un poco de ajo machacado y aceite.",temp:null,utensilio:null,tiempo:"15 min"},
      {num:2,titulo:"Calentar la plancha",descripcion:"Calienta la plancha o sartén de hierro a fuego muy fuerte hasta que humee.",temp:"Fuego muy fuerte",utensilio:"Plancha o sartén de hierro",tiempo:"2 min"},
      {num:3,titulo:"Cocinar",descripcion:"Coloca los filetes y no los muevas 2 minutos. Da la vuelta y cocina 2 minutos más. Para un lomo de 1.5cm queda al punto perfecto.",temp:"Fuego fuerte",utensilio:"Plancha",tiempo:"4 min total"},
      {num:4,titulo:"Reposar",descripcion:"Deja reposar 2 minutos antes de servir. Añade un chorrito de limón.",temp:null,utensilio:null,tiempo:"2 min reposo"},
    ],
    consejo:"El lomo de cerdo se seca fácilmente. Es mejor dejarlo ligeramente rosado en el centro que pasarlo de cocción."
  },
  "huevos fritos con patatas": {
    pasos:[
      {num:1,titulo:"Freír las patatas",descripcion:"Pela y corta las patatas en láminas o gajos. Fríe en aceite abundante a fuego medio-bajo hasta que estén tiernas. Sube el fuego para dorarlas. Escurre y sala.",temp:"150°C primero, 180°C al final",utensilio:"Sartén honda",tiempo:"20 min"},
      {num:2,titulo:"Huevos fritos",descripcion:"En aceite muy caliente, casca los huevos de uno en uno. El aceite caliente hace que la clara se buffle y quede crujiente en los bordes. Inclina la sartén y baña la yema con aceite caliente.",temp:"Aceite 180-190°C",utensilio:"Sartén pequeña",tiempo:"1-2 min por huevo"},
      {num:3,titulo:"Servir",descripcion:"Sirve los huevos sobre las patatas inmediatamente. Rompe la yema al comer para que bañe las patatas.",temp:null,utensilio:"Plato caliente",tiempo:"1 min"},
    ],
    consejo:"El secreto del huevo frito perfecto es el aceite muy caliente. La clara debe quedar crujiente por los bordes y la yema líquida."
  },
  "ensalada mixta": {
    pasos:[
      {num:1,titulo:"Preparar ingredientes",descripcion:"Lava y seca bien la lechuga. Trocea en trozos grandes. Corta el tomate en gajos, el pepino en rodajas y la cebolla en juliana fina.",temp:null,utensilio:"Tabla, centrifugadora de lechuga",tiempo:"8 min"},
      {num:2,titulo:"Cocer los huevos",descripcion:"Si no los tienes cocidos, ponlos en agua fría, lleva a ebullición y cuece 10 minutos. Enfría en agua fría y pela.",temp:"Agua hirviendo",utensilio:"Cazuela pequeña",tiempo:"10 min"},
      {num:3,titulo:"Montar",descripcion:"Coloca la lechuga como base. Distribuye encima el tomate, pepino, cebolla, aceitunas, atún escurrido y huevo en cuartos.",temp:null,utensilio:"Bol o fuente grande",tiempo:"3 min"},
      {num:4,titulo:"Aliñar",descripcion:"Aliña con sal, un buen chorro de aceite de oliva virgen extra y vinagre al gusto justo antes de servir.",temp:null,utensilio:null,tiempo:"1 min"},
    ],
    consejo:"Aliña siempre en el último momento para que la lechuga no se ablande. Sal primero, luego vinagre, finalmente aceite."
  },
  "estofado de ternera": {
    pasos:[
      {num:1,titulo:"Sellar la carne",descripcion:"Corta la ternera en cubos de 3cm y salpimienta. Dórala en aceite caliente por todos los lados formando costra. Trabaja en tandas para no enfriar la sartén. Retira y reserva.",temp:"Fuego fuerte",utensilio:"Cazuela de hierro o barro",tiempo:"10 min"},
      {num:2,titulo:"Sofrito",descripcion:"En el mismo aceite sofríe la cebolla, pimiento y ajo a fuego medio. Añade el tomate troceado y cocina 5 minutos.",temp:"Fuego medio",utensilio:"Cazuela",tiempo:"12 min"},
      {num:3,titulo:"Cocción lenta",descripcion:"Reincorpora la carne, añade el laurel, pimienta en grano y cubre con agua o caldo. Tapa y cocina a fuego muy lento hasta que la carne esté tan tierna que se deshaga.",temp:"Fuego muy lento (90°C)",utensilio:"Cazuela tapada",tiempo:"1.5-2h"},
      {num:4,titulo:"Patatas y final",descripcion:"30 minutos antes del final añade las patatas troceadas. Rectifica de sal. Debe quedar con una salsa espesa.",temp:"Fuego lento",utensilio:"Cazuela",tiempo:"30 min"},
    ],
    consejo:"Cuanta más paciencia tengas con el fuego lento, más tierna quedará la carne. En olla exprés se reduce a 35 minutos."
  },
  "dorada al horno": {
    pasos:[
      {num:1,titulo:"Base de patatas",descripcion:"Pela y corta las patatas en rodajas finas. Extiéndelas en la fuente de horno con aceite, sal y la cebolla en juliana. Hornea 20 minutos para que se ablanden antes de poner el pescado.",temp:"180°C",utensilio:"Fuente de horno",tiempo:"20 min"},
      {num:2,titulo:"Preparar el pescado",descripcion:"Limpia las doradas (pídelo en la pescadería). Salpimienta por dentro y por fuera. Introduce en el interior láminas de ajo, perejil y rodajas de limón.",temp:null,utensilio:null,tiempo:"5 min"},
      {num:3,titulo:"Hornear",descripcion:"Coloca las doradas sobre las patatas. Riega con aceite y añade los tomates cortados alrededor. Hornea hasta que la piel esté dorada y la carne se separe de la espina.",temp:"200°C",utensilio:"Fuente de horno",tiempo:"25-30 min"},
      {num:4,titulo:"Servir",descripcion:"Sirve directamente de la fuente con el jugo de cocción. Acompaña con el limón restante.",temp:null,utensilio:"Fuente",tiempo:"2 min"},
    ],
    consejo:"Para saber si el pescado está listo, pincha la parte más gruesa cerca de la espina — la carne debe separarse fácilmente y ser blanca."
  },
  "potaje de vigilia": {
    pasos:[
      {num:1,titulo:"Remojar y desalar",descripcion:"La noche anterior, remoja los garbanzos en agua fría. Desala el bacalao en agua fría cambiándola 3 veces en 24h.",temp:null,utensilio:"Dos recipientes grandes",tiempo:"24h previas"},
      {num:2,titulo:"Sofrito base",descripcion:"Sofríe la cebolla y el ajo picados. Añade el tomate y el pimentón. Cocina 8 minutos.",temp:"Fuego medio",utensilio:"Cazuela grande",tiempo:"10 min"},
      {num:3,titulo:"Garbanzos",descripcion:"Añade los garbanzos escurridos y cubre de agua fría. Lleva a ebullición, espuma y cocina a fuego lento hasta que estén tiernos.",temp:"Fuego lento",utensilio:"Cazuela grande",tiempo:"1.5-2h"},
      {num:4,titulo:"Bacalao y espinacas",descripcion:"Desmenuza el bacalao quitando pieles y espinas. Los últimos 10 minutos añade el bacalao y las espinacas. Rectifica de sal con cuidado (el bacalao ya sala).",temp:"Fuego lento",utensilio:"Cazuela",tiempo:"10 min"},
    ],
    consejo:"Este plato mejora muchísimo de un día para otro. El bacalao debe añadirse al final para que no quede seco."
  },
  "pasta con verduras": {
    pasos:[
      {num:1,titulo:"Saltear verduras",descripcion:"Corta todas las verduras en dados pequeños. En una sartén grande con aceite, saltea la cebolla y el ajo. Añade el pimiento, la berenjena y el calabacín por ese orden, dejando 2 minutos entre cada uno.",temp:"Fuego medio-alto",utensilio:"Sartén grande",tiempo:"15 min"},
      {num:2,titulo:"Salsa",descripcion:"Añade el tomate triturado, sal y orégano. Cocina a fuego lento 10 minutos.",temp:"Fuego lento",utensilio:"Sartén",tiempo:"10 min"},
      {num:3,titulo:"Cocer la pasta",descripcion:"Cuece los penne en agua con abundante sal al dente. Escurre reservando agua de cocción.",temp:"Agua hirviendo",utensilio:"Olla grande",tiempo:"Según paquete"},
      {num:4,titulo:"Mezclar y servir",descripcion:"Mezcla la pasta con la salsa de verduras. Añade un chorrito de agua de cocción si hace falta para ligar. Sirve con parmesano rallado.",temp:null,utensilio:"Sartén grande",tiempo:"2 min"},
    ],
    consejo:"Varía las verduras según la temporada. En verano con pisto, en invierno con calabaza y puerro."
  },
  "chuletas a la plancha": {
    pasos:[
      {num:1,titulo:"Marinar",descripcion:"Mezcla aceite, ajo machacado, romero y sal. Frota las chuletas y deja marinar 20 minutos.",temp:null,utensilio:"Plato",tiempo:"20 min"},
      {num:2,titulo:"Calentar plancha",descripcion:"Calienta la plancha a fuego muy fuerte. Las chuletas deben chisporrotear al contacto.",temp:"Fuego máximo",utensilio:"Plancha acanalada o sartén de hierro",tiempo:"2 min calentamiento"},
      {num:3,titulo:"Cocinar",descripcion:"Cocina 2-3 minutos por cada lado. El cordero debe quedar rosado en el interior para estar en su punto.",temp:"Fuego fuerte",utensilio:"Plancha",tiempo:"4-6 min total"},
      {num:4,titulo:"Servir",descripcion:"Sirve con un chorrito de limón. Acompaña con patatas o ensalada.",temp:null,utensilio:"Plato caliente",tiempo:"1 min"},
    ],
    consejo:"Las chuletas de cordero son mejores al punto — si se hacen demasiado pierden toda su jugosidad y sabor."
  },
  "crema de puerros": {
    pasos:[
      {num:1,titulo:"Limpiar y cortar",descripcion:"Limpia los puerros eliminando la parte verde oscura y las raíces. Córtalos en rodajas. Pica la cebolla.",temp:null,utensilio:"Tabla y cuchillo",tiempo:"8 min"},
      {num:2,titulo:"Pochar",descripcion:"Derrite la mantequilla en una olla. Pocha el puerro y la cebolla a fuego muy lento hasta que estén completamente blandos y transparentes, sin que cojan color.",temp:"Fuego muy lento",utensilio:"Olla de fondo grueso",tiempo:"15 min"},
      {num:3,titulo:"Patata y caldo",descripcion:"Añade la patata pelada y troceada. Cubre con el caldo caliente. Cocina hasta que la patata esté muy tierna.",temp:"Fuego medio-bajo",utensilio:"Olla",tiempo:"20 min"},
      {num:4,titulo:"Triturar y acabar",descripcion:"Tritura a máxima potencia. Añade la nata y tritura de nuevo. Rectifica de sal. Debe quedar una crema muy fina y sedosa.",temp:null,utensilio:"Batidora de vaso o túrmix",tiempo:"3 min"},
    ],
    consejo:"Para una crema más fina, pásala por un colador chino después de triturar. Sirve con unos croûtons o taquitos de jamón."
  },
  "bocadillo de tortilla": {
    pasos:[
      {num:1,titulo:"Freír las patatas",descripcion:"Pela y corta las patatas en láminas finas. Fríe en aceite de oliva a fuego lento con la cebolla hasta que estén tiernas. Escurre bien.",temp:"Fuego lento",utensilio:"Sartén",tiempo:"20 min"},
      {num:2,titulo:"Cuajar la tortilla",descripcion:"Bate los huevos con sal. Mezcla con las patatas escurridas. Cuaja en sartén antiadherente por ambos lados.",temp:"Fuego medio",utensilio:"Sartén antiadherente 20cm",tiempo:"6 min"},
      {num:3,titulo:"Montar el bocadillo",descripcion:"Abre el pan por la mitad. Coloca la tortilla caliente. Puedes añadir tomate rallado, mayonesa o lechuga al gusto.",temp:null,utensilio:"Tabla",tiempo:"2 min"},
    ],
    consejo:"La tortilla del bocadillo está mejor con la yema ligeramente jugosa para que no quede seco al comer."
  },
  "pollo a la cerveza": {
    pasos:[
      {num:1,titulo:"Dorar el pollo",descripcion:"Trocea el pollo y salpimienta. Dóralo bien en aceite caliente por todos los lados. Retira y reserva.",temp:"Fuego fuerte",utensilio:"Cazuela",tiempo:"10 min"},
      {num:2,titulo:"Sofrito",descripcion:"En el mismo aceite sofríe la cebolla, ajo y zanahoria. Cuando estén blandos, reincorpora el pollo.",temp:"Fuego medio",utensilio:"Cazuela",tiempo:"8 min"},
      {num:3,titulo:"Añadir cerveza",descripcion:"Vierte la cerveza por encima del pollo. Añade el laurel y el tomillo. La cerveza se evaporará parcialmente y caramelizará.",temp:"Fuego fuerte al inicio, luego lento",utensilio:"Cazuela tapada",tiempo:"35-40 min"},
      {num:4,titulo:"Reducir salsa",descripcion:"Retira el pollo. Si la salsa queda líquida, reduce a fuego fuerte hasta que tenga consistencia. Rectifica de sal.",temp:"Fuego fuerte",utensilio:"Cazuela",tiempo:"5-10 min"},
    ],
    consejo:"Usa una cerveza tipo lager o rubia. Las cervezas negras dan un sabor más intenso y amargo que no a todo el mundo le gusta."
  },
  "canelones": {
    pasos:[
      {num:1,titulo:"Relleno",descripcion:"Sofríe la cebolla y el ajo. Añade la carne picada y desmenuza. Incorpora el tomate frito y cocina 10 minutos. Deja templar.",temp:"Fuego medio",utensilio:"Sartén",tiempo:"15 min"},
      {num:2,titulo:"Bechamel",descripcion:"Derrite la mantequilla, añade la harina y cocina 2 minutos. Incorpora la leche caliente poco a poco sin parar de remover. Condimenta con sal y nuez moscada. Cocina hasta que espese.",temp:"Fuego medio",utensilio:"Cazo, varillas",tiempo:"10 min"},
      {num:3,titulo:"Rellenar",descripcion:"Cuece las láminas de pasta según instrucciones. Coloca relleno en cada lámina y enrolla formando los canelones. Colócalos en una fuente engrasada.",temp:null,utensilio:"Fuente de horno",tiempo:"15 min"},
      {num:4,titulo:"Gratinar",descripcion:"Cubre con la bechamel y queso rallado. Gratina en el horno hasta que estén dorados.",temp:"Horno grill 200°C",utensilio:"Horno",tiempo:"15-20 min"},
    ],
    consejo:"Los canelones mejoran de un día para otro. Puedes prepararlos con antelación y gratinarlos justo antes de servir."
  },
  "marmitako": {
    pasos:[
      {num:1,titulo:"Sofrito vasco",descripcion:"Sofríe la cebolla, los pimientos y el ajo muy picados a fuego lento hasta que estén completamente blandos y melosos. Añade el tomate y el pimentón de La Vera.",temp:"Fuego lento",utensilio:"Cazuela de barro o hierro",tiempo:"20 min"},
      {num:2,titulo:"Patatas chasqueadas",descripcion:"Pela y trocea las patatas chasqueándolas (rompiendo el último trozo para liberar almidón). Añade al sofrito y rehoga 3 minutos.",temp:"Fuego medio",utensilio:"Cazuela",tiempo:"3 min"},
      {num:3,titulo:"Caldo",descripcion:"Cubre con agua o caldo de pescado. Cocina hasta que las patatas estén casi tiernas.",temp:"Fuego medio-bajo",utensilio:"Cazuela",tiempo:"20 min"},
      {num:4,titulo:"Añadir el bonito",descripcion:"Corta el bonito en dados grandes. Añade al guiso y cocina solo 5 minutos — el pescado no necesita más. Si se pasa queda seco.",temp:"Fuego lento",utensilio:"Cazuela",tiempo:"5 min"},
    ],
    consejo:"El marmitako es un plato de temporada — el bonito fresco de verano es imprescindible. Con atún en conserva el resultado no es el mismo."
  },
  "zarangollo": {
    pasos:[
      {num:1,titulo:"Pochar cebolla",descripcion:"Pela y corta la cebolla en juliana fina. Sofríe en aceite de oliva a fuego muy lento hasta que esté completamente transparente y melosa. Es el paso más importante.",temp:"Fuego muy lento",utensilio:"Sartén grande",tiempo:"20 min"},
      {num:2,titulo:"Calabacín",descripcion:"Lava el calabacín sin pelar y córtalo en rodajas finas o en medias lunas. Añade a la sartén con la cebolla y sal. Sofríe a fuego lento removiendo hasta que esté completamente tierno.",temp:"Fuego lento",utensilio:"Sartén grande",tiempo:"20 min"},
      {num:3,titulo:"Huevos",descripcion:"Bate los huevos y viértelos sobre las verduras. A fuego mínimo, remueve suavemente con espátula hasta que cuajen al gusto — puede ser más o menos cuajado según preferencia.",temp:"Fuego mínimo",utensilio:"Sartén, espátula de silicona",tiempo:"3-4 min"},
    ],
    consejo:"El zarangollo murciano es un plato humilde pero delicioso. La clave es la paciencia con la cebolla — cuanto más tiempo la poches más dulce quedará."
  },
  "bacalao con tomate": {
    pasos:[
      {num:1,titulo:"Preparar el bacalao",descripcion:"Si es salado, desálalo 48h cambiando el agua. Sécalo bien y enharina ligeramente. Márcalo en aceite caliente por ambos lados. Retira.",temp:"Fuego medio-alto",utensilio:"Sartén",tiempo:"4 min"},
      {num:2,titulo:"Sofrito",descripcion:"En el mismo aceite sofríe la cebolla, pimiento y ajo. Añade el tomate rallado o triturado y el pimentón. Cocina a fuego medio 10 minutos.",temp:"Fuego medio",utensilio:"Cazuela baja",tiempo:"12 min"},
      {num:3,titulo:"Cocción final",descripcion:"Coloca el bacalao sobre la salsa. Tapa y cocina a fuego lento 8-10 minutos, moviendo la cazuela en círculos para que ligue la salsa con la gelatina del bacalao.",temp:"Fuego lento",utensilio:"Cazuela baja tapada",tiempo:"10 min"},
    ],
    consejo:"No salar la salsa hasta el final — el bacalao siempre aporta su propia sal aunque esté desalado."
  },
  "olla podrida": {
    pasos:[
      {num:1,titulo:"Remojar alubias",descripcion:"La noche anterior remoja las alubias en agua fría abundante.",temp:null,utensilio:"Bol grande",tiempo:"12h remojo"},
      {num:2,titulo:"Primer hervor",descripcion:"Pon las alubias en agua fría. Cuando hierva, tira el agua y cubre de nuevo con agua fría. Añade la cebolla, el ajo y el laurel. Cocina a fuego muy lento.",temp:"Fuego muy lento",utensilio:"Olla grande",tiempo:"1.5h"},
      {num:3,titulo:"Añadir embutidos",descripcion:"A mitad de cocción incorpora el chorizo, la morcilla y la panceta. Continúa cocinando hasta que las alubias estén tiernas pero enteras.",temp:"Fuego lento",utensilio:"Olla grande",tiempo:"45 min más"},
      {num:4,titulo:"Sofrito y acabar",descripcion:"Haz un sofrito aparte con el pimentón y el ajo y añádelo al guiso. Rectifica de sal y deja reposar 10 minutos tapado.",temp:null,utensilio:"Sartén pequeña",tiempo:"10 min reposo"},
    ],
    consejo:"Como la fabada, nunca remuevas con cuchara — agita la olla para que no se rompan las alubias."
  },
  "tortilla francesa": {
    pasos:[
      {num:1,titulo:"Batir los huevos",descripcion:"Casca los huevos en un bol y bate enérgicamente con un tenedor hasta que la clara y la yema estén completamente integradas. Añade una pizca de sal.",temp:null,utensilio:"Bol, tenedor",tiempo:"1 min"},
      {num:2,titulo:"Calentar la sartén",descripcion:"Calienta una sartén antiadherente pequeña a fuego medio-alto. Añade la mantequilla y cuando espume y baje la espuma vierte los huevos.",temp:"Fuego medio-alto",utensilio:"Sartén antiadherente 18-20cm",tiempo:"30 seg"},
      {num:3,titulo:"Cuajar y enrollar",descripcion:"Con movimientos rápidos de muñeca y con una espátula, mueve los huevos del borde al centro. Cuando casi estén cuajados pero el centro aún cremoso, inclina la sartén y enrolla la tortilla sobre sí misma hacia el borde.",temp:"Fuego medio",utensilio:"Sartén, espátula",tiempo:"1-2 min"},
    ],
    consejo:"La tortilla francesa perfecta es dorada por fuera y cremosa por dentro. Se hace en menos de 2 minutos — la velocidad es la clave."
  },
  "gambas al ajillo": {
    pasos:[
      {num:1,titulo:"Preparar las gambas",descripcion:"Pela las gambas dejando la cola si quieres presentación. Sécalas con papel de cocina.",temp:null,utensilio:"Papel de cocina",tiempo:"5 min"},
      {num:2,titulo:"Aceite con ajo",descripcion:"En una cazuelita de barro o sartén, calienta el aceite a fuego medio-bajo. Añade el ajo laminado y las guindillas. Confita lentamente hasta que el ajo esté dorado sin quemarse.",temp:"Fuego medio-bajo",utensilio:"Cazuelita de barro",tiempo:"5 min"},
      {num:3,titulo:"Gambas",descripcion:"Sube el fuego al máximo. Añade las gambas y una pizca de sal. Saltea 1-2 minutos hasta que estén rosadas. No más o quedarán gomosas.",temp:"Fuego máximo",utensilio:"Cazuelita de barro",tiempo:"1-2 min"},
      {num:4,titulo:"Servir",descripcion:"Sirve inmediatamente en la cazuelita chisporroteando. Añade perejil picado. Acompaña con pan para mojar.",temp:null,utensilio:"Cazuelita de barro",tiempo:"1 min"},
    ],
    consejo:"Las gambas al ajillo deben servirse inmediatamente y en el recipiente donde se cocinaron, que sigue caliente. El aceite hirviendo es parte del plato."
  },
  "caldo gallego": {
    pasos:[
      {num:1,titulo:"Remojar las alubias",descripcion:"La noche anterior remoja las alubias en agua fría.",temp:null,utensilio:"Bol grande",tiempo:"12h remojo"},
      {num:2,titulo:"Cocción base",descripcion:"Pon las alubias en agua fría con la panceta. Cuando hierva, espuma bien y baja el fuego. Cocina a fuego lento.",temp:"Fuego lento",utensilio:"Olla grande",tiempo:"1h"},
      {num:3,titulo:"Añadir verduras y embutido",descripcion:"Incorpora el chorizo, las patatas troceadas y los grelos limpios. Ajusta de sal. Cocina hasta que todo esté tierno.",temp:"Fuego lento",utensilio:"Olla grande",tiempo:"40 min"},
    ],
    consejo:"Los grelos son el alma del caldo gallego. Si no los encuentras, puedes sustituir por berza o repollo aunque el sabor cambia."
  },
  "chipirones en su tinta": {
    pasos:[
      {num:1,titulo:"Limpiar chipirones",descripcion:"Limpia los chipirones reservando la tinta. Puedes pedir al pescadero que te los limpie y que te guarde la tinta aparte.",temp:null,utensilio:"Tabla",tiempo:"15 min o que lo haga el pescadero"},
      {num:2,titulo:"Sofrito largo",descripcion:"Sofríe la cebolla y el ajo a fuego muy lento durante 20 minutos hasta que estén completamente pochados y melosos.",temp:"Fuego muy lento",utensilio:"Cazuela",tiempo:"20 min"},
      {num:3,titulo:"Chipirones y vino",descripcion:"Sube el fuego, añade los chipirones y saltea 2 minutos. Añade el vino blanco y deja evaporar.",temp:"Fuego fuerte",utensilio:"Cazuela",tiempo:"4 min"},
      {num:4,titulo:"Tinta y cocción",descripcion:"Disuelve la tinta en un poco de agua o caldo y añade junto con el tomate. Cocina tapado a fuego lento 20-25 minutos hasta que los chipirones estén tiernos. Sirve con arroz blanco.",temp:"Fuego lento",utensilio:"Cazuela tapada",tiempo:"25 min"},
    ],
    consejo:"Si los chipirones quedan duros es que les falta cocción — con más tiempo siempre ablandan. El arroz blanco es imprescindible para acompañar."
  },
  "pollo con champiñones": {
    pasos:[
      {num:1,titulo:"Dorar el pollo",descripcion:"Salpimienta las pechugas y dóralas en aceite por ambos lados. Retira.",temp:"Fuego fuerte",utensilio:"Sartén honda",tiempo:"6 min"},
      {num:2,titulo:"Champiñones y cebolla",descripcion:"En el mismo aceite sofríe la cebolla y el ajo. Añade los champiñones laminados y saltea hasta que pierdan el agua.",temp:"Fuego medio-alto",utensilio:"Sartén honda",tiempo:"10 min"},
      {num:3,titulo:"Vino y nata",descripcion:"Añade el vino blanco y deja evaporar el alcohol. Incorpora la nata, mezcla y lleva a ebullición suave.",temp:"Fuego medio",utensilio:"Sartén",tiempo:"5 min"},
      {num:4,titulo:"Cocción final",descripcion:"Reincorpora el pollo en la salsa. Tapa y cocina a fuego lento hasta que el pollo esté completamente hecho y la salsa haya espesado.",temp:"Fuego lento",utensilio:"Sartén tapada",tiempo:"15 min"},
    ],
    consejo:"No sobrecocines la nata o se puede cortar. Mantenla a fuego suave una vez añadida."
  },
  "paella de verduras": {
    pasos:[
      {num:1,titulo:"Sofrito",descripcion:"Sofríe el ajo y el tomate rallado en aceite hasta que se evapore el agua. Añade el pimentón rápidamente para que no se queme.",temp:"Fuego medio",utensilio:"Paellera",tiempo:"8 min"},
      {num:2,titulo:"Verduras",descripcion:"Añade el pimiento en tiras, las alcachofas en cuartos y las judías verdes. Saltea 5 minutos.",temp:"Fuego medio",utensilio:"Paellera",tiempo:"5 min"},
      {num:3,titulo:"Arroz y caldo",descripcion:"Añade el arroz y nacaréalo 2 minutos. Vierte el caldo caliente con el azafrán. No remuevas más.",temp:"Fuego fuerte al inicio, luego medio",utensilio:"Paellera",tiempo:"18-20 min"},
      {num:4,titulo:"Reposo",descripcion:"Apaga el fuego y cubre con papel de periódico 5 minutos.",temp:null,utensilio:"Papel de periódico",tiempo:"5 min reposo"},
    ],
    consejo:"El socarrat es igual de importante en la paella de verduras. Los últimos 2 minutos sube el fuego para conseguirlo."
  },
  "sopa castellana": {
    pasos:[
      {num:1,titulo:"Sofrito de ajo",descripcion:"En una cazuela con aceite sofríe los ajos laminados a fuego medio hasta que estén dorados. Añade el jamón en dados y sofríe 1 minuto más.",temp:"Fuego medio",utensilio:"Cazuela de barro o olla",tiempo:"5 min"},
      {num:2,titulo:"Pan y pimentón",descripcion:"Añade el pan del día anterior en rebanadas. Mézclalo con el sofrito. Añade el pimentón rápidamente.",temp:"Fuego medio",utensilio:"Cazuela",tiempo:"2 min"},
      {num:3,titulo:"Caldo",descripcion:"Vierte el caldo caliente. Lleva a ebullición y cocina 10 minutos hasta que el pan se deshaga e integre en el caldo.",temp:"Fuego medio",utensilio:"Cazuela",tiempo:"10 min"},
      {num:4,titulo:"Huevos escalfados",descripcion:"Casca los huevos directamente en la sopa hirviendo. Tapa y deja que se escalfen con el calor.",temp:"Fuego mínimo tapado",utensilio:"Cazuela tapada",tiempo:"3-4 min"},
    ],
    consejo:"La sopa castellana es perfecta para días fríos. El pan debe ser del día anterior o más para que tenga consistencia."
  },
  "berenjenas rellenas": {
    pasos:[
      {num:1,titulo:"Vaciar las berenjenas",descripcion:"Corta las berenjenas por la mitad. Con una cuchara, vacía la pulpa dejando 1cm de borde. Pica la pulpa y reserva.",temp:null,utensilio:"Cuchara, tabla",tiempo:"8 min"},
      {num:2,titulo:"Relleno",descripcion:"Sofríe la cebolla y el ajo. Añade la carne picada y desmenuza. Incorpora la pulpa de berenjena picada y el tomate frito. Cocina 10 minutos.",temp:"Fuego medio",utensilio:"Sartén",tiempo:"15 min"},
      {num:3,titulo:"Rellenar y hornear",descripcion:"Rellena las mitades de berenjena con la mezcla. Coloca en bandeja de horno. Cubre con queso rallado y orégano.",temp:"190°C",utensilio:"Bandeja de horno",tiempo:"20-25 min"},
    ],
    consejo:"Puedes añadir bechamel por encima antes de gratinar para una versión más cremosa y contundente."
  },
  "sepia con patatas": {
    pasos:[
      {num:1,titulo:"Limpiar y marcar la sepia",descripcion:"Limpia la sepia y córtala en trozos. Márcala en aceite caliente hasta que esté dorada. Retira.",temp:"Fuego fuerte",utensilio:"Cazuela",tiempo:"5 min"},
      {num:2,titulo:"Sofrito",descripcion:"En el mismo aceite sofríe la cebolla y el ajo. Añade el tomate rallado y cocina 8 minutos.",temp:"Fuego medio",utensilio:"Cazuela",tiempo:"10 min"},
      {num:3,titulo:"Patatas y sepia",descripcion:"Añade las patatas chasqueadas, la sepia y el pimentón. Cubre con agua o caldo. Cocina a fuego lento.",temp:"Fuego lento",utensilio:"Cazuela tapada",tiempo:"35-40 min"},
      {num:4,titulo:"Acabar",descripcion:"Añade el perejil picado. Rectifica de sal. El guiso debe quedar caldoso.",temp:null,utensilio:"Cazuela",tiempo:"2 min"},
    ],
    consejo:"La sepia necesita cocción larga para ablandarse. Si usas sepia congelada, descongélala bien antes de cocinar."
  },
  "crema de guisantes": {
    pasos:[
      {num:1,titulo:"Base aromática",descripcion:"Sofríe la cebolla y el ajo en aceite a fuego lento. Añade la patata en dados y sofríe 2 minutos.",temp:"Fuego lento",utensilio:"Olla",tiempo:"10 min"},
      {num:2,titulo:"Guisantes y caldo",descripcion:"Añade los guisantes (frescos o congelados) y cubre con caldo caliente. Cocina 10 minutos.",temp:"Fuego medio",utensilio:"Olla",tiempo:"10 min"},
      {num:3,titulo:"Triturar",descripcion:"Añade la nata y la menta. Tritura a máxima potencia. Para una crema extra fina, pasa por colador.",temp:null,utensilio:"Batidora de vaso",tiempo:"3 min"},
      {num:4,titulo:"Servir",descripcion:"Sirve con taquitos de jamón serrano crujiente por encima y un hilo de aceite.",temp:null,utensilio:"Cuencos",tiempo:"2 min"},
    ],
    consejo:"La menta fresca es el toque diferencial de esta crema. No uses mucha — solo una pizca para refrescar sin enmascarar el guisante."
  },
  "ternera con pimientos": {
    pasos:[
      {num:1,titulo:"Sellar la ternera",descripcion:"Salpimienta los filetes. En una sartén muy caliente con poco aceite, séllalos 2 minutos por lado. Deben quedar dorados por fuera. Retira y reserva.",temp:"Fuego muy fuerte",utensilio:"Sartén de hierro o plancha",tiempo:"4 min"},
      {num:2,titulo:"Pimientos",descripcion:"En la misma sartén con un poco más de aceite, sofríe la cebolla y el ajo. Añade los pimientos en tiras y cocina hasta que estén bien blandos.",temp:"Fuego medio",utensilio:"Sartén",tiempo:"15 min"},
      {num:3,titulo:"Juntar y servir",descripcion:"Reincorpora la ternera sobre los pimientos. Calienta 2 minutos y sirve. Los filetes deben quedar jugosos en el interior.",temp:"Fuego medio",utensilio:"Sartén",tiempo:"2 min"},
    ],
    consejo:"No pases demasiado los filetes de ternera. Jugosos por dentro es el objetivo. Los pimientos bien pochados hacen el resto."
  },
  "alubias blancas con chorizo": {
    pasos:[
      {num:1,titulo:"Remojar",descripcion:"Remoja las alubias en agua fría la noche anterior.",temp:null,utensilio:"Bol",tiempo:"12h"},
      {num:2,titulo:"Primer hervor",descripcion:"Pon las alubias en agua fría. Lleva a ebullición, espuma y cambia el agua.",temp:"Fuego fuerte",utensilio:"Olla grande",tiempo:"5 min"},
      {num:3,titulo:"Sofrito y cocción",descripcion:"Sofríe la cebolla, zanahoria y ajo en aceite. Añade las alubias, el chorizo, el laurel y el pimentón. Cubre de agua fría. Cocina a fuego lento asustando 3 veces.",temp:"Fuego muy lento",utensilio:"Olla grande",tiempo:"1.5-2h"},
      {num:4,titulo:"Rectificar",descripcion:"Cuando las alubias estén tiernas, rectifica de sal. Si queda poco caldo, espesa aplastando unas alubias. Deja reposar 10 minutos.",temp:null,utensilio:"Cuchara de madera",tiempo:"10 min reposo"},
    ],
    consejo:"Las alubias blancas son más delicadas que las rojas — cuida la cocción para que no se rompan."
  },
  "tarta de queso": {
    pasos:[
      {num:1,titulo:"Base de galleta",descripcion:"Tritura las galletas hasta hacerlas polvo. Mezcla con la mantequilla derretida. Prensa la mezcla en el fondo de un molde desmontable. Mete en la nevera.",temp:"Nevera",utensilio:"Molde desmontable 22cm, procesador",tiempo:"10 min + 30 min nevera"},
      {num:2,titulo:"Relleno",descripcion:"Bate el queso crema con el azúcar hasta que esté suave. Añade los huevos uno a uno batiendo bien. Incorpora la nata y la harina tamizada. Mezcla hasta que sea homogéneo.",temp:null,utensilio:"Batidora eléctrica",tiempo:"5 min"},
      {num:3,titulo:"Hornear",descripcion:"Vierte el relleno sobre la base. Hornea al baño maría o en horno con vapor. La tarta debe quedar ligeramente temblorosa en el centro.",temp:"160°C",utensilio:"Horno, molde",tiempo:"50-60 min"},
      {num:4,titulo:"Enfriar",descripcion:"Deja enfriar completamente dentro del horno apagado con la puerta entreabierta. Luego mete en la nevera mínimo 4 horas.",temp:"Horno apagado, luego nevera",utensilio:"Nevera",tiempo:"Mínimo 4h"},
    ],
    consejo:"El secreto de la tarta de queso cremosa es no abrirla mientras hornea y dejarla enfriar lentamente. Los cambios bruscos de temperatura la agrietan."
  },
  "pimientos rellenos": {
    pasos:[
      {num:1,titulo:"Cocer el arroz",descripcion:"Cuece el arroz en agua con sal hasta que esté casi listo (un poco duro). Escurre y reserva.",temp:"Agua hirviendo",utensilio:"Cazuela",tiempo:"12 min"},
      {num:2,titulo:"Relleno",descripcion:"Sofríe la cebolla y el ajo. Añade la carne picada y desmenuza. Incorpora el tomate frito y el arroz. Mezcla y cocina 5 minutos.",temp:"Fuego medio",utensilio:"Sartén",tiempo:"12 min"},
      {num:3,titulo:"Rellenar y hornear",descripcion:"Corta la tapa superior de los pimientos y retira las semillas. Rellena con la mezcla sin apretar demasiado. Coloca en fuente, añade un poco de agua en el fondo y hornea.",temp:"180°C",utensilio:"Fuente de horno",tiempo:"35-40 min"},
      {num:4,titulo:"Gratinar",descripcion:"Los últimos 5 minutos añade queso rallado por encima y sube el grill.",temp:"Grill 200°C",utensilio:"Horno",tiempo:"5 min"},
    ],
    consejo:"Elige pimientos que se tengan solos de pie. Si se caen, córtales un poco la base (sin agujero) para que se estabilicen."
  },
  "soldaditos de pavía": {
    pasos:[
      {num:1,titulo:"Preparar el bacalao",descripcion:"Corta el bacalao en tiras de 2x6cm aproximadamente. Sécalas muy bien con papel de cocina.",temp:null,utensilio:"Papel de cocina",tiempo:"5 min"},
      {num:2,titulo:"Masa de tempura",descripcion:"Mezcla la harina con la cerveza fría hasta obtener una masa sin grumos de consistencia similar a la nata líquida. Añade una pizca de sal.",temp:null,utensilio:"Bol",tiempo:"3 min"},
      {num:3,titulo:"Freír",descripcion:"Calienta el aceite a 180°C. Pasa las tiras de bacalao por la masa y fríe en tandas hasta que estén doradas y crujientes. Escurre.",temp:"180°C",utensilio:"Sartén honda o freidora",tiempo:"3 min por tanda"},
      {num:4,titulo:"Servir",descripcion:"Sirve inmediatamente con tiras de pimiento asado encima. Son tradicionales de las tapas de Sevilla.",temp:null,utensilio:"Plato",tiempo:"2 min"},
    ],
    consejo:"La cerveza muy fría en la masa crea un rebozado más crujiente y ligero. Si usas agua con gas muy fría también funciona."
  },
  "risotto de setas": {
    pasos:[
      {num:1,titulo:"Preparar las setas",descripcion:"Limpia las setas con papel húmedo. Córtalas en láminas. Saltéalas en mantequilla a fuego fuerte hasta que estén doradas. Reserva.",temp:"Fuego fuerte",utensilio:"Sartén",tiempo:"5 min"},
      {num:2,titulo:"Base del risotto",descripcion:"En una cazuela sofríe la cebolla y el ajo en aceite a fuego medio. Añade el arroz y tuéstalo 2 minutos removiendo.",temp:"Fuego medio",utensilio:"Cazuela de fondo grueso",tiempo:"5 min"},
      {num:3,titulo:"Vino y caldo",descripcion:"Añade el vino blanco y remueve hasta que se evapore. Después añade el caldo caliente cucharón a cucharón, removiendo constantemente y esperando que se absorba antes del siguiente.",temp:"Fuego medio",utensilio:"Cazuela, cuchara de madera",tiempo:"18-20 min"},
      {num:4,titulo:"Mantecato",descripcion:"Fuera del fuego, añade la mantequilla fría en dados y el parmesano rallado. Remueve enérgicamente para emulsionar. Incorpora las setas. Deja reposar 2 minutos.",temp:null,utensilio:"Cazuela",tiempo:"2 min"},
    ],
    consejo:"El mantecato (el último paso con mantequilla y parmesano) es lo que da la cremosidad al risotto. No te lo saltes."
  },
  "arroz a banda": {
    pasos:[
      {num:1,titulo:"Fumet de marisco",descripcion:"Saltea las cabezas de gambas aplastándolas con una cuchara para extraer el jugo. Añade agua, cebolla y laurel. Hierve 20 minutos y cuela.",temp:"Fuego fuerte y luego medio",utensilio:"Cazuela, colador",tiempo:"25 min"},
      {num:2,titulo:"Sofrito con ñoras",descripcion:"Rehidrata las ñoras en agua caliente 20 minutos. Sofríe el ajo en aceite, añade el tomate y la pulpa de las ñoras. Incorpora el pimentón.",temp:"Fuego medio",utensilio:"Paellera",tiempo:"10 min"},
      {num:3,titulo:"Arroz",descripcion:"Añade el arroz y nacaréalo. Vierte el fumet caliente con el azafrán (doble volumen que arroz). No remuevas. Cocina a fuego medio.",temp:"Fuego fuerte inicio, luego medio",utensilio:"Paellera",tiempo:"18-20 min"},
      {num:4,titulo:"Marisco",descripcion:"Los últimos 5 minutos añade las gambas y los calamares encima. El arroz a banda se sirve solo, con el marisco aparte o alioli.",temp:"Fuego medio",utensilio:"Paellera",tiempo:"5 min"},
    ],
    consejo:"El arroz a banda tradicional se sirve en dos vueltas: primero el arroz con alioli, luego el marisco. Un manjar de la costa valenciana."
  },
  "pollo a la mostaza": {
    pasos:[
      {num:1,titulo:"Dorar el pollo",descripcion:"Salpimienta las pechugas y dóralas en aceite por ambos lados. Retira.",temp:"Fuego fuerte",utensilio:"Sartén",tiempo:"6 min"},
      {num:2,titulo:"Sofrito y vino",descripcion:"Sofríe la cebolla y el ajo. Añade el vino blanco y deja evaporar el alcohol.",temp:"Fuego medio",utensilio:"Sartén",tiempo:"8 min"},
      {num:3,titulo:"Salsa de mostaza",descripcion:"Añade la nata y la mostaza. Mezcla bien y lleva a ebullición suave. Reincorpora el pollo.",temp:"Fuego lento",utensilio:"Sartén",tiempo:"20 min"},
    ],
    consejo:"Usa mostaza de Dijon para un sabor más suave, o mostaza antigua con grano para más carácter. La mostaza no debe hervir fuerte o amarga."
  },
  "espinacas con garbanzos": {
    pasos:[
      {num:1,titulo:"Pan frito",descripcion:"Fríe las rebanadas de pan en aceite hasta que estén doradas. Machácalas en un mortero con los ajos fritos y el comino.",temp:"Fuego medio",utensilio:"Sartén, mortero",tiempo:"5 min"},
      {num:2,titulo:"Sofrito",descripcion:"En el mismo aceite sofríe el ajo restante. Añade el tomate rallado y el pimentón. Cocina 5 minutos.",temp:"Fuego medio",utensilio:"Cazuela grande",tiempo:"7 min"},
      {num:3,titulo:"Garbanzos y espinacas",descripcion:"Añade los garbanzos escurridos y las espinacas. Incorpora la majada de pan y el vinagre. Mezcla bien y cocina 5 minutos a fuego lento.",temp:"Fuego lento",utensilio:"Cazuela",tiempo:"5 min"},
    ],
    consejo:"La majada de pan frito es lo que espesa y da sabor a este guiso. Es el secreto de la cocina andaluza tradicional."
  },
  "carrillada al vino": {
    pasos:[
      {num:1,titulo:"Marinar",descripcion:"Salpimenta las carrilladas y cúbrelas con el vino tinto, las verduras y las hierbas. Marina en la nevera mínimo 4 horas, mejor toda la noche.",temp:"Nevera",utensilio:"Bol o bolsa",tiempo:"4-12h"},
      {num:2,titulo:"Dorar",descripcion:"Escurre y seca la carne. Dórala en aceite caliente por todos los lados. Reserva. En el mismo aceite sofríe las verduras del marinado.",temp:"Fuego fuerte",utensilio:"Cazuela de hierro",tiempo:"12 min"},
      {num:3,titulo:"Vino y cocción",descripcion:"Añade el vino del marinado y lleva a ebullición 5 minutos. Reincorpora la carne. Tapa y cocina a fuego muy lento hasta que la carne esté tan tierna que se pueda partir con una cuchara.",temp:"Fuego muy lento",utensilio:"Cazuela tapada",tiempo:"2.5-3h"},
      {num:4,titulo:"Salsa",descripcion:"Retira la carne. Tritura y cuela la salsa. Reduce si hace falta. Rectifica de sal.",temp:"Fuego fuerte para reducir",utensilio:"Batidora, colador",tiempo:"10 min"},
    ],
    consejo:"La carrillada es el plato que más mejora con reposo. Hecha el día anterior, la carne absorbe toda la salsa y el sabor se intensifica."
  },
  "tortitas americanas": {
    pasos:[
      {num:1,titulo:"Masa",descripcion:"Mezcla los ingredientes secos (harina, azúcar, levadura, sal) en un bol. En otro bate los huevos con la leche y la mantequilla derretida. Une ambas mezclas sin batir en exceso — es normal que queden grumos.",temp:null,utensilio:"Dos boles, varillas",tiempo:"5 min"},
      {num:2,titulo:"Reposo",descripcion:"Deja reposar la masa 5-10 minutos. Esto activa la levadura y da esponjosidad.",temp:null,utensilio:"Bol tapado",tiempo:"10 min"},
      {num:3,titulo:"Cocinar",descripcion:"Calienta una sartén antiadherente a fuego medio-bajo con un poco de mantequilla. Vierte un cazo de masa. Cuando aparezcan burbujas en la superficie y los bordes estén secos, da la vuelta. Cocina 1 minuto más.",temp:"Fuego medio-bajo",utensilio:"Sartén antiadherente",tiempo:"2-3 min por tortita"},
    ],
    consejo:"No aplastes las tortitas con la espátula — eso elimina el aire y las hace duras. Sírvelas con miel, arce o frutas."
  },
  "fideuà": {
    pasos:[
      {num:1,titulo:"Preparar el fumet de marisco",descripcion:"Saltea las cabezas de gambas y las cáscaras en aceite a fuego fuerte aplastándolas bien. Añade agua, cebolla y laurel. Hierve 20 minutos y cuela. Este caldo potenciará enormemente el sabor.",temp:"Fuego fuerte y luego medio",utensilio:"Cazuela, colador",tiempo:"25 min"},
      {num:2,titulo:"Sofrito y base",descripcion:"En la paellera o cazuela plana, sofríe el ajo picado y el tomate rallado en aceite a fuego medio hasta que pierda el agua y se concentre. Añade el pimentón rápidamente.",temp:"Fuego medio",utensilio:"Paellera o cazuela plana y amplia",tiempo:"10 min"},
      {num:3,titulo:"Marcar el marisco",descripcion:"Sube el fuego y añade los calamares y el marisco. Saltea 3 minutos para que cojan color y suelten sus jugos.",temp:"Fuego fuerte",utensilio:"Paellera",tiempo:"3 min"},
      {num:4,titulo:"Tostar los fideos",descripcion:"Añade los fideos gruesos o finos a la paellera. Tuéstalos 2-3 minutos removiendo hasta que cojan un ligero color dorado. Este tostado es lo que da el sabor característico a la fideuà.",temp:"Fuego medio-alto",utensilio:"Paellera",tiempo:"3 min"},
      {num:5,titulo:"Cocción con fumet",descripcion:"Añade el fumet caliente (doble volumen que los fideos) con el azafrán disuelto. Distribuye bien el marisco. No remuevas más. Cocina a fuego fuerte los primeros 5 minutos y luego baja.",temp:"Fuego fuerte y luego medio",utensilio:"Paellera",tiempo:"12-15 min"},
      {num:6,titulo:"Gratinar (el secreto)",descripcion:"Cuando el caldo se haya absorbido, mete la paellera en el horno en posición grill para que los fideos se pongan de punta y se gratinen ligeramente. Sirve con alioli.",temp:"Horno grill a 220°C",utensilio:"Horno, paellera apta para horno",tiempo:"3-4 min"},
    ],
    consejo:"El alioli casero es imprescindible. El tostado de los fideos y el gratinado final son los dos pasos que más diferencian una fideuà mediocre de una excepcional."
  },
};

// ── Icono por producto ───────────────────────────────────────
const ICONOS = {
  // LÁCTEOS
  "leche":"🥛","leche entera":"🥛","leche semidesnatada":"🥛","leche desnatada":"🥛",
  "leche de avena":"🌾","leche de soja":"🫘","leche de almendras":"🌰",
  "leche condensada":"🍯","leche evaporada":"🥛",
  "yogur":"🫙","yogur natural":"🫙","yogur griego":"🫙","yogur de frutas":"🍓",
  "kéfir":"🥛","cuajada":"🥛","natillas":"🍮","flan":"🍮",
  "queso":"🧀","queso manchego":"🧀","queso fresco":"🧀","queso tierno":"🧀",
  "queso semicurado":"🧀","queso curado":"🧀","queso en lonchas":"🧀",
  "queso rallado":"🧀","queso mozzarella":"🧀","queso parmesano":"🧀",
  "queso brie":"🧀","queso gouda":"🧀","queso cheddar":"🧀","queso ricotta":"🧀",
  "queso mascarpone":"🧀","queso emmental":"🧀","queso camembert":"🧀",
  "queso roquefort":"🧀","queso de cabra":"🧀","queso burgos":"🧀","requesón":"🧀",
  "mantequilla":"🧈","margarina":"🧈",
  "nata":"🥛","nata para cocinar":"🥛","nata montada":"🍦","crema agria":"🥛","crema de leche":"🥛",
  "batido":"🥤","batido de chocolate":"🍫","batido de fresa":"🍓",
  "huevo":"🥚",
  // CARNES
  "pollo":"🍗","pechuga de pollo":"🍗","muslo de pollo":"🍗","contramuslo":"🍗",
  "alita de pollo":"🍗","cuarto trasero":"🍗","pollo entero":"🐓","carcasa de pollo":"🐓",
  "ternera":"🥩","filete de ternera":"🥩","entrecot":"🥩","solomillo":"🥩",
  "chuletón":"🥩","chuleta":"🥩","costilla de ternera":"🦴","ossobuco":"🥩",
  "redondo de ternera":"🥩","falda de ternera":"🥩","morcillo":"🥩",
  "aguja de ternera":"🥩","lomo bajo":"🥩","lomo alto":"🥩","picaña":"🥩",
  "vacío":"🥩","babilla":"🥩",
  "cerdo":"🐷","lomo de cerdo":"🥩","solomillo de cerdo":"🥩",
  "secreto ibérico":"🐷","presa ibérica":"🐷","pluma ibérica":"🐷","lagarto ibérico":"🐷",
  "costilla de cerdo":"🦴","panceta":"🥓","papada":"🐷","codillo":"🍖",
  "manitas de cerdo":"🐷","carrillada":"🥩","presa de cerdo":"🐷","aguja de cerdo":"🥩",
  "hamburguesa":"🍔","carne picada":"🥩","carne picada mixta":"🥩",
  "albóndiga":"🍝","escalope":"🥩",
  "pavo":"🦃","pechuga de pavo":"🦃","filete de pavo":"🦃",
  "cordero":"🐑","pierna de cordero":"🍖","paletilla de cordero":"🍖",
  "chuleta de cordero":"🥩","chuletillas de cordero":"🥩",
  "conejo":"🐇","conejo troceado":"🐇","cabrito":"🐐",
  "pato":"🦆","magret de pato":"🦆","pechuga de pato":"🦆",
  "codorniz":"🐦","perdiz":"🐦",
  "jamón":"🍖","jamón serrano":"🍖","jamón ibérico":"🍖","jamón cocido":"🍖","jamón york":"🍖",
  // CHARCUTERÍA
  "paleta ibérica":"🍖","lomo embuchado":"🌀",
  "chorizo":"🌶️","chorizo fresco":"🌶️","chorizo extra":"🌶️",
  "salchichón":"🥖","fuet":"🥖","chistorra":"🌭",
  "morcilla":"🩸","butifarra":"🌭","longaniza":"🌭","sobrasada":"🫙",
  "salami":"🍕","mortadela":"🍖",
  "bacon":"🥓","beicon":"🥓",
  "salchicha":"🌭","salchicha de frankfurt":"🌭","salchicha cocktail":"🌭",
  "pavo ahumado":"🦃","pechuga de pavo en lonchas":"🦃",
  "fiambre":"🍖","cabeza de jabalí":"🐗","cecina":"🥩","bresaola":"🥩",
  // PESCADOS
  "salmón":"🐟","filete de salmón":"🐟","lomo de salmón":"🐟","salmón ahumado":"🐟",
  "atún":"🐠","bonito":"🐟",
  "merluza":"🐟","filete de merluza":"🐟","rodaja de merluza":"🐟",
  "bacalao":"🐟","bacalao desalado":"🐟","bacalao salado":"🐟","bacalao al punto de sal":"🐟",
  "dorada":"🐠","lubina":"🐟",
  "trucha":"🐟","trucha arcoíris":"🐟",
  "rape":"🐟","cola de rape":"🐟",
  "pez espada":"⚔️","emperador":"⚔️",
  "rodaballo":"🐟","lenguado":"🐟","gallo":"🐟","pescadilla":"🐟",
  "boquerón":"🐟","anchoa":"🐟","sardina":"🐟","caballa":"🐟",
  "chicharro":"🐟","palometa":"🐟","jurel":"🐟","salmonete":"🐟",
  "besugo":"🐟","corvina":"🐟","mero":"🐟","urta":"🐟",
  "pintarroja":"🦈","cazón":"🦈",
  // MARISCO
  "gamba":"🦐","gamba blanca":"🦐","gamba roja":"🦐","gamba arrocera":"🦐",
  "langostino":"🦐","langostino cocido":"🦐",
  "cigala":"🦞","langosta":"🦞","bogavante":"🦞",
  "nécora":"🦀","centollo":"🦀","buey de mar":"🦀","cangrejo":"🦀",
  "percebe":"🐚",
  "mejillón":"🦪","almeja":"🐚","chirla":"🐚","berberecho":"🐚",
  "navaja":"🐚","ostra":"🦪","vieira":"🐚","zamburiña":"🐚",
  "calamar":"🦑","chipirón":"🦑","sepia":"🦑","jibia":"🦑",
  "pulpo":"🐙","pota":"🐙",
  "surimi":"🍣","palito de cangrejo":"🍣",
  // VERDURAS
  "tomate":"🍅","tomate pera":"🍅","tomate cherry":"🍅","tomate raf":"🍅",
  "tomate kumato":"🍅","tomate verde":"🍅",
  "lechuga":"🥬","lechuga romana":"🥬","lechuga iceberg":"🥬","lechuga batavia":"🥬",
  "cebolla":"🧅","cebolla morada":"🧅","cebolleta":"🌿","cebollino":"🌿","chalota":"🧅",
  "ajo":"🧄","ajo tierno":"🌿","ajo negro":"🧄",
  "patata":"🥔","patata nueva":"🥔","boniato":"🍠","batata":"🍠",
  "zanahoria":"🥕","zanahoria baby":"🥕",
  "pepino":"🥒","pepinillo":"🥒",
  "pimiento":"🫑","pimiento rojo":"🫑","pimiento verde":"🫑","pimiento amarillo":"🫑",
  "pimiento del padrón":"🫑","pimiento morrón":"🫑","pimiento de asar":"🫑",
  "espinaca":"🌿","acelga":"🌿",
  "brócoli":"🥦","coliflor":"🥦","col":"🥬","repollo":"🥬",
  "col lombarda":"🥬","col rizada":"🥬","kale":"🥬","coles de bruselas":"🥦",
  "puerro":"🌿","calabacín":"🥒","calabaza":"🎃","berenjena":"🍆",
  "seta":"🍄","champiñón":"🍄","portobello":"🍄","shiitake":"🍄","boletus":"🍄","seta ostra":"🍄",
  "remolacha":"🫚","alcachofa":"🌸","espárrago":"🌿","espárrago verde":"🌿","espárrago blanco":"🌿",
  "judía verde":"🫘","vaina":"🫘",
  "apio":"🌿","hinojo":"🌿","nabo":"🫚","chirivía":"🫚",
  "rabanito":"🔴","rábano":"🔴",
  "endibia":"🥬","escarola":"🥬","canónigos":"🌿","rúcula":"🌿","berro":"🌿","lombarda":"🥬",
  "maíz":"🌽","maíz dulce":"🌽",
  "aguacate":"🥑","edamame":"🫘","pak choi":"🥬",
  "borraja":"🌿","cardo":"🌿","grelo":"🌿","tirabeque":"🫘",
  // FRUTAS
  "naranja":"🍊","naranja de mesa":"🍊","naranja de zumo":"🍊",
  "manzana":"🍎","manzana golden":"🍎","manzana fuji":"🍎","manzana granny smith":"🍏","manzana royal gala":"🍎",
  "plátano":"🍌","plátano de canarias":"🍌",
  "pera":"🍐","pera conferencia":"🍐","pera limonera":"🍐",
  "uva":"🍇","uva blanca":"🍇","uva negra":"🍇","uva sin pepitas":"🍇",
  "limón":"🍋","lima":"🍋","pomelo":"🍊",
  "mandarina":"🍊","clementina":"🍊",
  "kiwi":"🥝",
  "fresa":"🍓","fresón":"🍓","frambuesa":"🫐","arándano":"🫐","mora":"🫐","grosella":"🍇",
  "cereza":"🍒","ciruela":"🍑","ciruela roja":"🍑","ciruela amarilla":"🍑",
  "melocotón":"🍑","nectarina":"🍑","paraguayo":"🍑","albaricoque":"🍑",
  "higo":"🍈","breva":"🍈","granada":"🍎","caqui":"🍊",
  "membrillo":"🍈","chirimoya":"🍈",
  "mango":"🥭","papaya":"🥭","piña":"🍍","sandía":"🍉",
  "melón":"🍈","melón piel de sapo":"🍈","melón galia":"🍈",
  "coco":"🥥","maracuyá":"🌺","lichi":"🍈","níspero":"🍊",
  "dátil":"🍯","platano macho":"🍌","kumquat":"🍊",
  // LEGUMBRES
  "lenteja":"🫘","lenteja pardina":"🫘","lenteja beluga":"🫘",
  "garbanzo":"🫘","garbanzo pedrosillano":"🫘",
  "alubia":"🫘","alubia blanca":"🫘","judía blanca":"🫘","judía pinta":"🫘","alubia roja":"🫘","frijol":"🫘",
  "guisante":"💚","haba":"🫘","soja":"🫘","tofu":"🫙","cacahuete":"🥜",
  // ESPECIAS
  "sal":"🧂","sal gorda":"🧂","sal fina":"🧂","sal marina":"🧂",
  "pimienta":"🌶️","pimienta negra":"🌶️","pimienta blanca":"🌶️",
  "orégano":"🌿","tomillo":"🌿","romero":"🌿","albahaca":"🌿",
  "perejil":"🌿","cilantro":"🌿","comino":"🌿","canela":"🍂",
  "pimentón":"🌶️","pimentón dulce":"🌶️","pimentón picante":"🌶️","pimentón de la vera":"🌶️",
  "curry":"🍛","cúrcuma":"🌿","jengibre":"🫚","azafrán":"🌸",
  "cayena":"🌶️","paprika":"🌶️","nuez moscada":"🌰","cardamomo":"🌿",
  "clavo":"🌿","laurel":"🌿","eneldo":"🌿","estragón":"🌿",
  "menta":"🌿","hierbabuena":"🌿","mejorana":"🌿","herbes de provence":"🌿",
  // PANADERÍA
  "pan":"🍞","pan de molde":"🍞","pan integral":"🍞","pan de centeno":"🍞",
  "baguette":"🥖","chapata":"🥖","hogaza":"🍞","pan de pueblo":"🍞",
  "focaccia":"🫓","pita":"🫓","tortilla de trigo":"🫓","wrap":"🫓",
  "panecillo":"🥐","bollito":"🥐",
  "tostada":"🍞","biscote":"🍞",
  "pan de hamburguesa":"🍔","pan de hotdog":"🌭",
  "croissant":"🥐","napolitana":"🥐","medialuna":"🥐","brioche":"🥐",
  "magdalena":"🧁","muffin":"🧁","donut":"🍩","palmera":"🍪",
  "ensaimada":"🥐","berlina":"🍩",
  "galleta":"🍪","galleta maría":"🍪","galleta digestive":"🍪","galleta de avena":"🍪",
  "bizcocho":"🎂","churro":"🍩",
  // DESPENSA
  "arroz":"🍚","arroz redondo":"🍚","arroz largo":"🍚","arroz basmati":"🍚",
  "arroz integral":"🍚","arroz bomba":"🍚",
  "pasta":"🍝","espagueti":"🍝","macarrón":"🍝","penne":"🍝","fideo":"🍝",
  "tagliatelle":"🍝","lasaña":"🍝","fusilli":"🍝","pasta integral":"🍝",
  "aceite de oliva":"🫒","aceite de oliva virgen extra":"🫒","aceite de girasol":"🌻",
  "vinagre":"🍶","vinagre de vino":"🍷","vinagre de manzana":"🍎","vinagre balsámico":"🍶",
  "azúcar":"🍬","azúcar moreno":"🍬","azúcar glass":"🍬","edulcorante":"🍬",
  "miel":"🍯","mermelada":"🍓",
  "harina":"🌾","harina de trigo":"🌾","harina integral":"🌾","harina de maíz":"🌽","harina de garbanzo":"🫘",
  "levadura":"🧫","levadura química":"🧫","bicarbonato":"🧪",
  "tomate frito":"🍅","tomate triturado":"🍅","tomate natural":"🍅","tomate en lata":"🥫",
  "caldo":"🍲","caldo de pollo":"🍲","caldo de carne":"🍲","caldo de verduras":"🍲","pastilla de caldo":"🍲",
  "conserva":"🥫","lata de atún":"🥫","atún en lata":"🥫","sardina en lata":"🥫","mejillón en lata":"🥫",
  "aceituna":"🫒","aceituna verde":"🫒","aceituna negra":"🫒","pepinillo":"🥒",
  "nuez":"🌰","almendra":"🌰","piñón":"🌲","avellana":"🌰",
  "anacardo":"🥜","pistache":"🌿","pistacho":"🌿",
  "pasas":"🍇","orejones":"🍑","dátil seco":"🍯",
  "cacao":"🍫","cacao en polvo":"🍫","chocolate":"🍫","chocolate negro":"🍫","chocolate con leche":"🍫",
  "colacao":"☕","nesquik":"🍫",
  "café":"☕","café molido":"☕","café en grano":"☕","café soluble":"☕","descafeinado":"☕",
  "té":"🍵","té verde":"🍵","infusión":"🍵",
  "cereales":"🌾","copos de avena":"🌾","avena":"🌾","granola":"🌾",
  "mayonesa":"🫙","ketchup":"🍅","mostaza":"🌭",
  "salsa de soja":"🫙","salsa worcestershire":"🫙","tabasco":"🌶️",
  "salsa barbacoa":"🍖","salsa pesto":"🌿",
  "pan rallado":"🍞","levadura de panadero":"🧫",
  // CONGELADOS
  "guisante congelado":"🧊","judía verde congelada":"🧊","espinaca congelada":"🧊",
  "brócoli congelado":"🧊","zanahoria congelada":"🧊","menestra congelada":"🧊",
  "merluza congelada":"🐟","gamba congelada":"🦐","calamar congelado":"🦑",
  "pizza congelada":"🍕","helado":"🍦","polo":"🍧","croqueta congelada":"🍤","patata frita congelada":"🍟",
  // BEBIDAS
  "agua":"💧","agua mineral":"💧","agua con gas":"💧",
  "zumo de naranja":"🍊","zumo de manzana":"🍎","zumo de piña":"🍍",
  "zumo de melocotón":"🍑","zumo de tomate":"🍅","zumo multifrutas":"🍹",
  "zumo de uva":"🍇","néctar de frutas":"🧃","refresco":"🥤",
  "cola":"🥤","coca cola":"🥤","pepsi":"🥤",
  "fanta naranja":"🍊","fanta limón":"🍋","sprite":"🥤","seven up":"🥤",
  "schweppes":"🥤","tónica":"🥤","bitter":"🥤","ginger ale":"🥤",
  "limonada":"🍋","naranjada":"🍊","horchata":"🥛","granizado":"🧊",
  "té frío":"🍵","té helado":"🍵","ice tea":"🍵","kombucha":"🫙",
  "bebida energética":"⚡","red bull":"⚡","monster":"⚡",
  "aquarius":"💦","powerade":"💦","isotónico":"💦",
  "vino":"🍷","vino tinto":"🍷","vino blanco":"🥂","vino rosado":"🍷",
  "cava":"🥂","champán":"🥂","prosecco":"🥂","vino espumoso":"🥂",
  "cerveza":"🍺","cerveza rubia":"🍺","cerveza negra":"🍺","cerveza sin alcohol":"🍺",
  "cerveza artesanal":"🍺","mahou":"🍺","estrella damm":"🍺","guinness":"🍺",
  "whisky":"🥃","bourbon":"🥃","ron":"🥃","vodka":"🥃",
  "gin":"🍸","ginebra":"🍸","tequila":"🍹","mezcal":"🍹",
  "brandy":"🥃","coñac":"🥃","armagnac":"🥃","calvados":"🥃",
  "sake":"🍶","licor":"🍾","amaretto":"🥃","baileys":"🥃",
  "limoncello":"🍋","pacharán":"🫐","orujo":"🥃","anís":"⭐",
  "aperol":"🍊","campari":"🍊","vermut":"🍸","martini":"🍸",
  "sidra":"🍾","sangría":"🍷","tinto de verano":"🍷","clara":"🍺",
  "sirope":"🍬","agua de coco":"🥥","leche de coco":"🥥",
  // LIMPIEZA
  "detergente":"🧺","detergente en polvo":"🧺","detergente líquido":"🧺","cápsulas de lavadora":"🧺",
  "suavizante":"🌸","lejía":"🫧","limpiahogar":"🧹","limpiacristales":"🪟",
  "desengrasante":"🧪","multiusos":"🧹","fregasuelos":"🧹","lavavajillas":"🍽️",
  "pastilla lavavajillas":"🍽️","bayeta":"🧽","estropajo":"🧽","esponja":"🧽","friegasuelos":"🧹",
  "papel de cocina":"🧻","papel higiénico":"🧻","servilleta":"🧻",
  "bolsa de basura":"🗑️","bolsa para aspiradora":"🌀",
  "ambientador":"🌸","quitamanchas":"🫧","insecticida":"🪲","abrillantador":"✨",
  // HIGIENE
  "gel de ducha":"🚿","jabón":"🧼","jabón de manos":"🧼","jabón líquido":"🧼",
  "champú":"🧴","champú anticaspa":"🧴","acondicionador":"🧴","mascarilla capilar":"🧴",
  "desodorante":"🌬️","antitranspirante":"🌬️",
  "pasta de dientes":"🦷","dentífrico":"🦷","cepillo de dientes":"🪥",
  "hilo dental":"🦷","enjuague bucal":"🦷",
  "maquinilla de afeitar":"🪒","espuma de afeitar":"🪒",
  "crema hidratante":"🧴","loción corporal":"🧴","protector solar":"☀️",
  "colonia":"🌸","perfume":"💐",
  "compresa":"🩹","tampón":"🩹","copa menstrual":"🩹",
  "pañal":"👶","toallita":"🧻",
  "algodón":"☁️","bastoncillo":"👂","pañuelo":"🤧","pañuelo de papel":"🤧",
  "tiritas":"🩹","venda":"🩹","paracetamol":"💊","ibuprofeno":"💊",
};

function getItemEmoji(singular, categoriaEmoji) {
  return ICONOS[singular.toLowerCase()] || categoriaEmoji;
}




// ── Normalizar unidades por categoría ───────────────────────
// Pescados y marisco: siempre ud
// Legumbres a granel: mantener g (se miden así)
// Especias: mantener tsp/tbsp
function normalizarUnidadItem(item){
  const cat=item.categoria;
  if((cat==="pescados"||cat==="marisco")&&item.unidad!=="ud"){
    const cantG=item.unidad==="g"?item.cantidad:item.unidad==="kg"?item.cantidad*1000:item.cantidad;
    const cantUd=Math.max(1,Math.round(cantG/400));
    return {...item,cantidad:cantUd,unidad:"ud"};
  }
  return item;
}


const EVENTOS_BASE = {
  "🏖️ Viaje de playa": {
    emoji:"🏖️",
    descripcion:"Esenciales para ir a la playa un día",
    items:[
      {nombre:"agua mineral",cantidad:6,unidad:"ud",categoria:"bebidas"},
      {nombre:"refresco",cantidad:4,unidad:"ud",categoria:"bebidas"},
      {nombre:"cerveza",cantidad:6,unidad:"ud",categoria:"bebidas"},
      {nombre:"fruta",cantidad:4,unidad:"ud",categoria:"frutas"},
      {nombre:"sándwich",cantidad:4,unidad:"ud",categoria:"panaderia"},
      {nombre:"protector solar",cantidad:1,unidad:"ud",categoria:"higiene"},
      {nombre:"snack",cantidad:1,unidad:"ud",categoria:"despensa"},
      {nombre:"hielo",cantidad:1,unidad:"ud",categoria:"congelados"},
    ]
  },
  "🔥 Barbacoa": {
    emoji:"🔥",
    descripcion:"Todo para una barbacoa perfecta",
    items:[
      {nombre:"costilla de cerdo",cantidad:1,unidad:"kg",categoria:"carnes"},
      {nombre:"chuleta de cordero",cantidad:8,unidad:"ud",categoria:"carnes"},
      {nombre:"chorizo fresco",cantidad:4,unidad:"ud",categoria:"charcuteria"},
      {nombre:"hamburguesa",cantidad:6,unidad:"ud",categoria:"carnes"},
      {nombre:"alita de pollo",cantidad:500,unidad:"g",categoria:"carnes"},
      {nombre:"pan de hamburguesa",cantidad:6,unidad:"ud",categoria:"panaderia"},
      {nombre:"tomate",cantidad:4,unidad:"ud",categoria:"verduras"},
      {nombre:"lechuga",cantidad:1,unidad:"ud",categoria:"verduras"},
      {nombre:"cebolla",cantidad:2,unidad:"ud",categoria:"verduras"},
      {nombre:"pimiento rojo",cantidad:2,unidad:"ud",categoria:"verduras"},
      {nombre:"mayonesa",cantidad:1,unidad:"ud",categoria:"despensa"},
      {nombre:"ketchup",cantidad:1,unidad:"ud",categoria:"despensa"},
      {nombre:"mostaza",cantidad:1,unidad:"ud",categoria:"despensa"},
      {nombre:"cerveza",cantidad:12,unidad:"ud",categoria:"bebidas"},
      {nombre:"agua mineral",cantidad:6,unidad:"ud",categoria:"bebidas"},
      {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
      {nombre:"aceite de oliva",cantidad:1,unidad:"ud",categoria:"despensa"},
    ]
  },
  "🎂 Cumpleaños": {
    emoji:"🎂",
    descripcion:"Lista para una fiesta de cumpleaños",
    items:[
      {nombre:"harina",cantidad:500,unidad:"g",categoria:"despensa"},
      {nombre:"azúcar",cantidad:300,unidad:"g",categoria:"despensa"},
      {nombre:"huevo",cantidad:6,unidad:"ud",categoria:"lacteos"},
      {nombre:"mantequilla",cantidad:200,unidad:"g",categoria:"lacteos"},
      {nombre:"nata montada",cantidad:2,unidad:"ud",categoria:"lacteos"},
      {nombre:"chocolate",cantidad:3,unidad:"ud",categoria:"despensa"},
      {nombre:"refresco",cantidad:6,unidad:"ud",categoria:"bebidas"},
      {nombre:"zumo multifrutas",cantidad:3,unidad:"ud",categoria:"bebidas"},
      {nombre:"agua mineral",cantidad:4,unidad:"ud",categoria:"bebidas"},
      {nombre:"snack",cantidad:3,unidad:"ud",categoria:"despensa"},
      {nombre:"galleta",cantidad:2,unidad:"ud",categoria:"panaderia"},
      {nombre:"servilleta",cantidad:1,unidad:"ud",categoria:"limpieza"},
    ]
  },
  "🎄 Navidad": {
    emoji:"🎄",
    descripcion:"Clásicos navideños para la mesa familiar",
    items:[
      {nombre:"jamón ibérico",cantidad:1,unidad:"ud",categoria:"charcuteria"},
      {nombre:"langostino cocido",cantidad:1,unidad:"kg",categoria:"marisco"},
      {nombre:"salmón ahumado",cantidad:2,unidad:"ud",categoria:"pescados"},
      {nombre:"foie",cantidad:1,unidad:"ud",categoria:"charcuteria"},
      {nombre:"queso manchego",cantidad:1,unidad:"ud",categoria:"lacteos"},
      {nombre:"cava",cantidad:3,unidad:"ud",categoria:"bebidas"},
      {nombre:"turrón",cantidad:2,unidad:"ud",categoria:"despensa"},
      {nombre:"polvorón",cantidad:1,unidad:"ud",categoria:"panaderia"},
      {nombre:"mazapán",cantidad:1,unidad:"ud",categoria:"despensa"},
      {nombre:"uva",cantidad:500,unidad:"g",categoria:"frutas"},
      {nombre:"cordero",cantidad:1,unidad:"kg",categoria:"carnes"},
      {nombre:"marisco",cantidad:1,unidad:"ud",categoria:"marisco"},
    ]
  },
  "🥗 Cena romántica": {
    emoji:"🥗",
    descripcion:"Para una noche especial para dos",
    items:[
      {nombre:"salmón",cantidad:2,unidad:"ud",categoria:"pescados"},
      {nombre:"langostino",cantidad:8,unidad:"ud",categoria:"marisco"},
      {nombre:"espárrago verde",cantidad:1,unidad:"ud",categoria:"verduras"},
      {nombre:"tomate cherry",cantidad:1,unidad:"ud",categoria:"verduras"},
      {nombre:"canónigos",cantidad:1,unidad:"ud",categoria:"verduras"},
      {nombre:"queso parmesano",cantidad:1,unidad:"ud",categoria:"lacteos"},
      {nombre:"vino blanco",cantidad:1,unidad:"ud",categoria:"bebidas"},
      {nombre:"chocolate negro",cantidad:2,unidad:"ud",categoria:"despensa"},
      {nombre:"fresas",cantidad:250,unidad:"g",categoria:"frutas"},
      {nombre:"nata montada",cantidad:1,unidad:"ud",categoria:"lacteos"},
      {nombre:"vela",cantidad:2,unidad:"ud",categoria:"otros"},
    ]
  },
  "⚽ Ver el partido": {
    emoji:"⚽",
    descripcion:"Aperitivos para ver el fútbol con amigos",
    items:[
      {nombre:"cerveza",cantidad:12,unidad:"ud",categoria:"bebidas"},
      {nombre:"refresco",cantidad:4,unidad:"ud",categoria:"bebidas"},
      {nombre:"chorizo",cantidad:1,unidad:"ud",categoria:"charcuteria"},
      {nombre:"jamón serrano",cantidad:1,unidad:"ud",categoria:"charcuteria"},
      {nombre:"queso manchego",cantidad:1,unidad:"ud",categoria:"lacteos"},
      {nombre:"aceituna",cantidad:1,unidad:"ud",categoria:"despensa"},
      {nombre:"patata frita congelada",cantidad:1,unidad:"ud",categoria:"congelados"},
      {nombre:"pan",cantidad:1,unidad:"ud",categoria:"panaderia"},
      {nombre:"tomate",cantidad:2,unidad:"ud",categoria:"verduras"},
    ]
  },
  "🏕️ Acampada": {
    emoji:"🏕️",
    descripcion:"Provisiones para el fin de semana en el campo",
    items:[
      {nombre:"agua mineral",cantidad:8,unidad:"ud",categoria:"bebidas"},
      {nombre:"conserva",cantidad:4,unidad:"ud",categoria:"despensa"},
      {nombre:"pan",cantidad:2,unidad:"ud",categoria:"panaderia"},
      {nombre:"jamón serrano",cantidad:1,unidad:"ud",categoria:"charcuteria"},
      {nombre:"queso",cantidad:1,unidad:"ud",categoria:"lacteos"},
      {nombre:"huevo",cantidad:6,unidad:"ud",categoria:"lacteos"},
      {nombre:"chorizo fresco",cantidad:4,unidad:"ud",categoria:"charcuteria"},
      {nombre:"fruta",cantidad:6,unidad:"ud",categoria:"frutas"},
      {nombre:"galleta",cantidad:2,unidad:"ud",categoria:"panaderia"},
      {nombre:"café soluble",cantidad:1,unidad:"ud",categoria:"despensa"},
      {nombre:"cerveza",cantidad:6,unidad:"ud",categoria:"bebidas"},
      {nombre:"aceite de oliva",cantidad:1,unidad:"ud",categoria:"despensa"},
      {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
    ]
  },
};

// ── Base de datos de consumo diario (días que dura para 1 persona) ──
const CONSUMO_BASE = {
  // HIGIENE (días para 1 persona)
  "papel higiénico":    {dias:5,  unidad:"ud", emoji:"🧻", categoria:"higiene",    tipico:6,   tip:"6 rollos"},
  "papel de cocina":    {dias:10, unidad:"ud", emoji:"🧻", categoria:"higiene",    tipico:2,   tip:"2 rollos"},
  "gel de ducha":       {dias:30, unidad:"ud", emoji:"🚿", categoria:"higiene",    tipico:1,   tip:"bote"},
  "champú":             {dias:30, unidad:"ud", emoji:"🧴", categoria:"higiene",    tipico:1,   tip:"bote"},
  "pasta de dientes":   {dias:45, unidad:"ud", emoji:"🦷", categoria:"higiene",    tipico:1,   tip:"tubo"},
  "desodorante":        {dias:45, unidad:"ud", emoji:"🌬️", categoria:"higiene",    tipico:1,   tip:"bote"},
  "jabón":              {dias:30, unidad:"ud", emoji:"🧼", categoria:"higiene",    tipico:1,   tip:"pastilla"},
  "compresa":           {dias:30, unidad:"ud", emoji:"🩹", categoria:"higiene",    tipico:1,   tip:"paquete"},
  "tampón":             {dias:30, unidad:"ud", emoji:"🩹", categoria:"higiene",    tipico:1,   tip:"caja"},

  // LIMPIEZA
  "detergente":         {dias:30, unidad:"ud", emoji:"🧺", categoria:"limpieza",   tipico:1,   tip:"caja/botella"},
  "lavavajillas":       {dias:20, unidad:"ud", emoji:"🍽️", categoria:"limpieza",   tipico:1,   tip:"botella"},
  "lejía":              {dias:30, unidad:"ud", emoji:"🫧", categoria:"limpieza",   tipico:1,   tip:"botella"},
  "suavizante":         {dias:30, unidad:"ud", emoji:"🌸", categoria:"limpieza",   tipico:1,   tip:"botella"},
  "limpiahogar":        {dias:30, unidad:"ud", emoji:"🧹", categoria:"limpieza",   tipico:1,   tip:"botella"},
  "bolsa de basura":    {dias:3,  unidad:"ud", emoji:"🗑️", categoria:"limpieza",   tipico:20,  tip:"rollo 20ud"},
  "estropajo":          {dias:14, unidad:"ud", emoji:"🧽", categoria:"limpieza",   tipico:3,   tip:"pack 3"},
  "servilleta":         {dias:5,  unidad:"ud", emoji:"🧻", categoria:"limpieza",   tipico:1,   tip:"paquete"},

  // LÁCTEOS
  "leche":              {dias:3,  unidad:"ud", emoji:"🥛", categoria:"lacteos",    tipico:6,   tip:"6 briks"},
  "yogur":              {dias:1,  unidad:"ud", emoji:"🫙", categoria:"lacteos",    tipico:4,   tip:"pack 4"},
  "mantequilla":        {dias:14, unidad:"ud", emoji:"🧈", categoria:"lacteos",    tipico:1,   tip:"tarrina"},
  "huevo":              {dias:2,  unidad:"ud", emoji:"🥚", categoria:"lacteos",    tipico:12,  tip:"docena"},
  "queso":              {dias:7,  unidad:"ud", emoji:"🧀", categoria:"lacteos",    tipico:1,   tip:"cuña"},
  "nata para cocinar":  {dias:14, unidad:"ud", emoji:"🥛", categoria:"lacteos",    tipico:1,   tip:"brick"},

  // DESPENSA BÁSICA
  "aceite de oliva":    {dias:20, unidad:"ud", emoji:"🫒", categoria:"despensa",   tipico:1,   tip:"botella 1L"},
  "aceite de girasol":  {dias:20, unidad:"ud", emoji:"🌻", categoria:"despensa",   tipico:1,   tip:"botella 1L"},
  "sal":                {dias:90, unidad:"ud", emoji:"🧂", categoria:"especias",   tipico:1,   tip:"bote"},
  "azúcar":             {dias:30, unidad:"ud", emoji:"🍬", categoria:"despensa",   tipico:1,   tip:"kilo"},
  "harina":             {dias:30, unidad:"ud", emoji:"🌾", categoria:"despensa",   tipico:1,   tip:"kilo"},
  "arroz":              {dias:14, unidad:"ud", emoji:"🍚", categoria:"despensa",   tipico:1,   tip:"kilo"},
  "pasta":              {dias:7,  unidad:"ud", emoji:"🍝", categoria:"despensa",   tipico:1,   tip:"paquete"},
  "tomate frito":       {dias:7,  unidad:"ud", emoji:"🍅", categoria:"despensa",   tipico:1,   tip:"bote"},
  "café":               {dias:14, unidad:"ud", emoji:"☕", categoria:"despensa",   tipico:1,   tip:"paquete 250g"},
  "café molido":        {dias:14, unidad:"ud", emoji:"☕", categoria:"despensa",   tipico:1,   tip:"paquete 250g"},
  "colacao":            {dias:14, unidad:"ud", emoji:"☕", categoria:"despensa",   tipico:1,   tip:"bote"},
  "pan":                {dias:2,  unidad:"ud", emoji:"🍞", categoria:"panaderia",  tipico:1,   tip:"barra/hogaza"},

  // BEBIDAS
  "agua mineral":       {dias:2,  unidad:"ud", emoji:"💧", categoria:"bebidas",    tipico:6,   tip:"pack 6"},
  "agua":               {dias:2,  unidad:"ud", emoji:"💧", categoria:"bebidas",    tipico:6,   tip:"pack 6"},
  "zumo de naranja":    {dias:3,  unidad:"ud", emoji:"🍊", categoria:"bebidas",    tipico:1,   tip:"brick 1L"},
  "cerveza":            {dias:7,  unidad:"ud", emoji:"🍺", categoria:"bebidas",    tipico:6,   tip:"pack 6"},
  "vino tinto":         {dias:7,  unidad:"ud", emoji:"🍷", categoria:"bebidas",    tipico:1,   tip:"botella"},
};

// Factor de consumo por modo
const MODO_FACTOR = {
  normal:    1.0,
  vacaciones:0.1,
  invitados: 1.8,
  intenso:   1.4,
};
// ── Orden de pasillo de supermercado ─────────────────────────
const ORDEN_SUPER = [
  "frutas","verduras","panaderia","lacteos","carnes","charcuteria",
  "pescados","marisco","congelados","legumbres","despensa","especias",
  "bebidas","limpieza","higiene","otros"
];

// ── Precios orientativos (€/ud o €/kg según unidad típica) ───
// Fuente: medias de mercado español 2024-2025 (Mercadona, Carrefour, Lidl)
// Precio por unidad de compra habitual. El usuario puede sobreescribirlos.
const PRECIOS_BASE = {
  // ── LÁCTEOS (€/envase habitual) ──────────────────────────────
  "leche":0.89,"leche entera":0.89,"leche semidesnatada":0.85,"leche desnatada":0.82,
  "leche de avena":1.49,"leche de soja":1.29,"leche de almendras":1.59,
  "leche condensada":1.45,"leche evaporada":0.99,
  "yogur":0.22,"yogur natural":0.18,"yogur griego":0.45,"yogur de frutas":0.35,
  "kéfir":1.29,"cuajada":0.69,"natillas":0.55,"flan":0.45,
  "queso":2.50,"queso manchego":3.20,"queso fresco":1.80,"queso tierno":2.10,
  "queso semicurado":2.80,"queso curado":3.50,"queso en lonchas":1.95,
  "queso rallado":1.75,"queso mozzarella":1.60,"queso parmesano":3.80,
  "queso brie":2.20,"queso gouda":2.40,"queso cheddar":2.30,"queso ricotta":2.10,
  "queso mascarpone":2.50,"queso emmental":2.60,"queso camembert":2.30,
  "queso roquefort":3.90,"queso de cabra":3.10,"queso burgos":1.40,"requesón":1.55,
  "mantequilla":1.85,"margarina":1.20,"nata":0.99,"nata para cocinar":0.95,
  "nata montada":1.45,"crema agria":1.20,"crema de leche":1.10,
  "batido":0.89,"batido de chocolate":0.95,"batido de fresa":0.95,
  "huevo":0.22,

  // ── CARNES (€/kg — se venden por peso, calcularCoste convierte) ──
  "pollo":3.50,"pechuga de pollo":6.90,"muslo de pollo":3.50,"contramuslo":3.80,
  "alita de pollo":2.90,"pollo entero":6.50,
  "ternera":12.50,"filete de ternera":14.90,"entrecot":18.50,"solomillo":24.00,
  "chuletón":16.90,"chuleta":10.50,"costilla de ternera":8.50,"ossobuco":9.90,
  "redondo de ternera":12.50,"falda de ternera":7.90,"morcillo":8.50,"babilla":11.50,
  "cerdo":5.50,"lomo de cerdo":7.50,"solomillo de cerdo":10.90,
  "secreto ibérico":13.50,"presa ibérica":14.90,"pluma ibérica":13.00,
  "costilla de cerdo":6.50,"panceta":4.90,"codillo":5.50,"carrillada":7.90,
  "hamburguesa":7.50,"carne picada":5.90,"carne picada mixta":5.50,
  "pavo":5.90,"pechuga de pavo":7.50,"filete de pavo":6.90,
  "cordero":10.50,"pierna de cordero":8.90,"paletilla de cordero":8.50,
  "chuleta de cordero":11.90,"chuletillas de cordero":10.90,
  "conejo":5.90,"conejo troceado":6.50,
  "pato":9.50,"magret de pato":11.90,

  // ── CHARCUTERÍA (€/envase ~200-250g) ────────────────────────
  "jamón":2.50,"jamón serrano":3.90,"jamón ibérico":8.90,
  "jamón cocido":2.20,"jamón york":1.90,
  "chorizo":2.20,"chorizo fresco":1.80,"salchichón":2.50,"fuet":2.20,
  "chistorra":2.80,"morcilla":1.90,"butifarra":2.90,"longaniza":2.50,
  "sobrasada":3.50,"salami":2.50,"mortadela":1.50,
  "bacon":1.90,"beicon":1.90,"salchicha":1.80,"salchicha de frankfurt":1.60,
  "paleta ibérica":4.50,"lomo embuchado":3.90,"cecina":4.50,"bresaola":4.20,
  "fiambre":1.50,"pavo ahumado":2.20,

  // ── PESCADOS (€/pieza o €/ud habitual) ──────────────────────
  "salmón":5.90,"filete de salmón":4.50,"salmón ahumado":3.90,
  "atún":4.50,"bonito":3.90,"merluza":5.50,"filete de merluza":3.90,
  "bacalao":4.90,"bacalao desalado":6.50,"bacalao salado":4.50,
  "dorada":4.50,"lubina":5.50,"trucha":3.50,"trucha arcoíris":3.20,
  "rape":8.90,"cola de rape":7.90,"pez espada":6.50,"emperador":6.50,
  "rodaballo":12.90,"lenguado":9.50,"gallo":3.90,"pescadilla":4.50,
  "boquerón":2.90,"sardina":1.90,"caballa":2.50,
  "besugo":9.90,"corvina":7.50,"mero":14.90,"salmonete":5.90,
  "cazón":4.50,"pintarroja":3.20,

  // ── MARISCO (€/ud o €/ración habitual) ──────────────────────
  "gamba":4.90,"gamba blanca":5.90,"gamba roja":8.90,"langostino":3.90,
  "langostino cocido":4.90,"cigala":6.50,"langosta":22.00,"bogavante":28.00,
  "nécora":5.90,"centollo":12.00,"buey de mar":9.90,"cangrejo":3.50,
  "percebe":8.90,"mejillón":3.50,"almeja":5.90,"chirla":3.50,
  "berberecho":2.90,"navaja":4.50,"ostra":2.80,"vieira":4.90,
  "calamar":4.90,"chipirón":5.50,"sepia":4.50,"pulpo":8.90,
  "surimi":2.20,"palito de cangrejo":2.20,

  // ── VERDURAS (€/ud, bote o manojo según se venden) ──────────
  // Precio por unidad de venta habitual en supermercado
  "tomate":0.25,"tomate cherry":1.80,"tomate pera":0.30,"tomate raf":0.60,
  "lechuga":0.89,"lechuga romana":1.10,"lechuga iceberg":0.79,
  "cebolla":0.35,"cebolla morada":0.45,"cebolleta":0.30,"chalota":0.50,
  "ajo":0.20,"ajo tierno":0.60,"ajo negro":1.90,
  "patata":0.18,"patata nueva":0.25,"boniato":0.60,"batata":0.60,
  "zanahoria":0.15,"pepino":0.55,"pepinillo":1.80,"pimiento":0.45,
  "pimiento rojo":0.55,"pimiento verde":0.35,"pimiento amarillo":0.65,
  "pimiento del padrón":1.80,"pimiento morrón":0.50,
  "espinaca":1.20,"acelga":0.90,"brócoli":1.20,"coliflor":1.50,
  "col":0.80,"repollo":0.90,"col lombarda":1.10,"col rizada":1.50,"kale":1.80,
  "coles de bruselas":1.50,"puerro":0.55,"calabacín":0.55,"calabaza":1.20,
  "berenjena":0.60,"seta":2.50,"champiñón":1.80,"portobello":2.20,
  "shiitake":3.50,"boletus":5.90,"remolacha":0.80,"alcachofa":0.90,
  "espárrago":2.20,"espárrago verde":2.50,"espárrago blanco":3.50,
  "judía verde":1.50,"vaina":1.50,"apio":0.80,"hinojo":1.20,
  "nabo":0.50,"rabanito":0.50,"endibia":0.60,"escarola":0.90,
  "canónigos":1.50,"rúcula":1.20,"maíz":0.55,"aguacate":0.85,
  "edamame":2.20,"pak choi":1.80,"borraja":1.50,"grelo":1.20,

  // ── FRUTAS (€/ud según fruta) ────────────────────────────────
  "naranja":0.30,"manzana":0.35,"manzana golden":0.30,"manzana fuji":0.40,
  "manzana granny smith":0.35,"plátano":0.25,"plátano de canarias":0.30,
  "pera":0.30,"uva":2.20,"uva blanca":2.40,"uva negra":2.50,
  "limón":0.20,"lima":0.35,"pomelo":0.70,"mandarina":0.20,"clementina":0.20,
  "kiwi":0.45,"fresa":2.90,"fresón":3.20,"frambuesa":2.90,"arándano":2.90,
  "mora":2.50,"cereza":5.90,"ciruela":0.30,"melocotón":0.45,"nectarina":0.45,
  "paraguayo":0.50,"albaricoque":0.30,"higo":0.40,"granada":1.20,
  "caqui":0.80,"chirimoya":1.90,"mango":1.20,"papaya":2.50,"piña":1.80,
  "sandía":3.90,"melón":2.50,"coco":1.50,"maracuyá":0.80,"lichi":0.30,
  "níspero":0.25,"dátil":0.45,

  // ── LEGUMBRES (€/bote 400g cocido o €/kg seco) ───────────────
  "lenteja":1.20,"garbanzo":1.35,"alubia":1.40,"alubia blanca":1.45,
  "judía blanca":1.40,"judía pinta":1.50,"frijol":1.60,"guisante":1.80,
  "haba":2.20,"soja":1.90,"tofu":2.50,"cacahuete":1.80,

  // ── ESPECIAS (€/bote) ─────────────────────────────────────────
  "sal":0.45,"pimienta":1.20,"pimienta negra":1.20,"orégano":0.99,
  "tomillo":1.10,"romero":1.10,"albahaca":1.20,"perejil":0.90,"cilantro":0.99,
  "comino":1.10,"canela":1.20,"pimentón":1.20,"pimentón dulce":1.20,
  "pimentón picante":1.20,"pimentón de la vera":2.20,"curry":1.50,
  "cúrcuma":1.40,"jengibre":2.20,"azafrán":3.50,"cayena":1.30,"paprika":1.20,
  "nuez moscada":1.80,"cardamomo":2.20,"clavo":1.50,"laurel":0.99,"eneldo":1.10,
  "menta":0.99,"hierbabuena":0.99,

  // ── PANADERÍA (€/pieza o paquete) ────────────────────────────
  "pan":1.20,"pan de molde":1.50,"pan integral":1.80,"pan de centeno":2.20,
  "baguette":0.99,"chapata":1.50,"hogaza":2.50,"focaccia":2.80,"pita":1.20,
  "tortilla de trigo":1.50,"wrap":1.80,"panecillo":0.25,"bollito":0.35,
  "tostada":1.80,"biscote":1.50,"pan de hamburguesa":1.50,"pan de hotdog":1.20,
  "croissant":0.99,"napolitana":1.20,"brioche":2.20,"magdalena":0.25,
  "muffin":1.20,"donut":0.89,"palmera":0.99,"ensaimada":1.50,"berlina":0.99,
  "galleta":1.80,"galleta maría":1.20,"galleta digestive":1.90,
  "bizcocho":2.50,"churro":0.30,

  // ── DESPENSA (€/envase habitual) ─────────────────────────────
  "arroz":1.10,"arroz redondo":1.05,"arroz basmati":1.80,"arroz integral":1.50,
  "arroz bomba":2.80,"pasta":0.99,"espagueti":0.99,"macarrón":0.89,
  "penne":0.99,"fideo":0.79,"lasaña":1.20,"fusilli":0.99,
  "aceite de oliva":3.50,"aceite de oliva virgen extra":5.90,"aceite de girasol":1.80,
  "vinagre":0.99,"vinagre de vino":1.20,"vinagre balsámico":2.50,
  "azúcar":0.95,"azúcar moreno":1.20,"miel":4.50,"mermelada":1.80,
  "harina":0.85,"harina de trigo":0.85,"harina integral":1.10,
  "levadura":0.45,"levadura química":0.85,"bicarbonato":0.75,
  "tomate frito":1.10,"tomate triturado":0.89,"tomate en lata":0.95,
  "caldo de pollo":1.20,"caldo de carne":1.20,"caldo de verduras":1.10,
  "pastilla de caldo":0.99,"conserva":1.50,"lata de atún":1.20,
  "atún en lata":1.20,"sardina en lata":0.99,"mejillón en lata":1.50,
  "aceituna":1.80,"aceituna verde":1.90,"aceituna negra":1.70,
  "nuez":3.50,"almendra":5.90,"piñón":9.90,"avellana":4.50,
  "anacardo":6.50,"pistacho":7.90,"pasas":2.20,"orejones":3.50,
  "cacao":2.20,"chocolate":1.50,"chocolate negro":1.80,"chocolate con leche":1.50,
  "colacao":3.90,"café":4.50,"café molido":4.90,"café soluble":5.50,
  "descafeinado":4.90,"té":2.50,"infusión":2.20,
  "cereales":2.90,"copos de avena":1.90,"avena":1.50,"granola":3.50,
  "mayonesa":1.80,"ketchup":1.50,"mostaza":1.20,"salsa de soja":2.20,
  "tabasco":3.50,"salsa barbacoa":2.20,"salsa pesto":2.80,
  "pan rallado":1.10,

  // ── CONGELADOS (€/bolsa/paquete) ─────────────────────────────
  "menestra congelada":2.50,"guisante congelado":1.80,"espinaca congelada":1.90,
  "brócoli congelado":2.20,"merluza congelada":4.90,"gamba congelada":6.90,
  "calamar congelado":5.50,"pizza congelada":3.50,"helado":3.20,
  "croqueta congelada":3.50,"patata frita congelada":2.20,

  // ── BEBIDAS NO ALCOHÓLICAS (€/ud/botella/brick) ───────────────
  "agua":0.25,"agua mineral":0.35,"agua con gas":0.50,
  "zumo de naranja":1.50,"zumo de manzana":1.20,"zumo multifrutas":1.30,
  "refresco":0.89,"cola":0.89,"coca cola":1.45,"pepsi":1.20,
  "fanta naranja":1.10,"fanta limón":1.10,"sprite":1.10,"tónica":0.95,
  "horchata":1.50,"té frío":1.10,"ice tea":1.10,"kombucha":2.90,
  "bebida energética":1.80,"red bull":1.80,"aquarius":1.20,"powerade":1.50,
  "batido de cacao":0.99,"batido de vainilla":0.99,

  // ── BEBIDAS ALCOHÓLICAS (€/botella o €/lata) ──────────────────
  "vino":3.50,"vino tinto":4.50,"vino blanco":4.20,"vino rosado":4.00,
  "cava":5.90,"champán":22.00,"prosecco":8.50,
  "cerveza":0.75,"cerveza sin alcohol":0.80,"cerveza artesanal":2.50,
  "mahou":0.85,"estrella damm":0.90,"guinness":1.80,
  "whisky":15.90,"ron":12.50,"vodka":11.90,"gin":14.50,"ginebra":12.90,
  "tequila":18.50,"brandy":12.50,"coñac":18.90,
  "amaretto":12.90,"baileys":14.50,"limoncello":8.90,"pacharán":9.50,
  "orujo":7.90,"anís":6.50,"aperol":12.90,"vermut":7.90,"sidra":2.50,

  // ── LIMPIEZA (€/envase habitual) ─────────────────────────────
  "detergente":5.50,"suavizante":3.90,"lejía":1.20,"limpiahogar":2.50,
  "limpiacristales":2.20,"desengrasante":2.80,"lavavajillas":2.50,
  "pastilla lavavajillas":7.90,"bayeta":1.20,"estropajo":0.89,"esponja":1.20,
  "papel de cocina":2.90,"papel higiénico":4.50,"servilleta":1.50,
  "bolsa de basura":2.20,"ambientador":2.90,"quitamanchas":3.50,

  // ── HIGIENE (€/envase habitual) ──────────────────────────────
  "gel de ducha":2.50,"jabón":1.80,"champú":3.90,"acondicionador":3.50,
  "desodorante":3.20,"pasta de dientes":2.50,"cepillo de dientes":2.90,
  "hilo dental":2.20,"enjuague bucal":3.50,"maquinilla de afeitar":8.90,
  "crema hidratante":4.50,"protector solar":8.90,"compresa":3.20,
  "tampón":3.80,"pañal":12.50,"toallita":3.50,"algodón":1.90,
  "bastoncillo":1.50,"pañuelo de papel":1.20,"tiritas":2.80,
  "paracetamol":2.90,"ibuprofeno":3.50,
};
// ── DICCIONARIO COMPLETO ─────────────────────────────────────────
// [singular, plural, categoria]
const DICCIONARIO = [
  // LÁCTEOS
  ["leche","leches","lacteos"],["leche entera","leches enteras","lacteos"],
  ["leche semidesnatada","leches semidesnatadas","lacteos"],["leche desnatada","leches desnatadas","lacteos"],
  ["yogur","yogures","lacteos"],["yogur natural","yogures naturales","lacteos"],
  ["yogur griego","yogures griegos","lacteos"],["yogur de frutas","yogures de frutas","lacteos"],
  ["kéfir","kéfires","lacteos"],["cuajada","cuajadas","lacteos"],
  ["natillas","natillas","lacteos"],["flan","flanes","lacteos"],
  ["queso","quesos","lacteos"],["queso manchego","quesos manchegos","lacteos"],
  ["queso fresco","quesos frescos","lacteos"],["queso tierno","quesos tiernos","lacteos"],
  ["queso semicurado","quesos semicurados","lacteos"],["queso curado","quesos curados","lacteos"],
  ["queso en lonchas","quesos en lonchas","lacteos"],["queso rallado","quesos rallados","lacteos"],
  ["queso mozzarella","quesos mozzarella","lacteos"],["queso parmesano","quesos parmesanos","lacteos"],
  ["queso brie","quesos brie","lacteos"],["queso gouda","quesos gouda","lacteos"],
  ["queso cheddar","quesos cheddar","lacteos"],["queso ricotta","quesos ricotta","lacteos"],
  ["queso mascarpone","quesos mascarpone","lacteos"],["queso emmental","quesos emmental","lacteos"],
  ["queso camembert","quesos camembert","lacteos"],["queso roquefort","quesos roquefort","lacteos"],
  ["queso de cabra","quesos de cabra","lacteos"],["queso burgos","quesos burgos","lacteos"],
  ["requesón","requesones","lacteos"],["mantequilla","mantequillas","lacteos"],
  ["margarina","margarinas","lacteos"],["nata","natas","lacteos"],
  ["nata para cocinar","natas para cocinar","lacteos"],["nata montada","natas montadas","lacteos"],
  ["crema agria","cremas agrias","lacteos"],["crema de leche","cremas de leche","lacteos"],
  ["leche condensada","leches condensadas","lacteos"],["leche evaporada","leches evaporadas","lacteos"],
  ["batido","batidos","lacteos"],["batido de chocolate","batidos de chocolate","lacteos"],
  ["batido de fresa","batidos de fresa","lacteos"],["leche de avena","leches de avena","lacteos"],
  ["leche de soja","leches de soja","lacteos"],["leche de almendras","leches de almendras","lacteos"],
  ["huevo","huevos","lacteos"],
  // CARNES
  ["pollo","pollos","carnes"],["pechuga de pollo","pechugas de pollo","carnes"],
  ["muslo de pollo","muslos de pollo","carnes"],["contramuslo","contramuslos","carnes"],
  ["alita de pollo","alitas de pollo","carnes"],["cuarto trasero","cuartos traseros","carnes"],
  ["pollo entero","pollos enteros","carnes"],["carcasa de pollo","carcasas de pollo","carnes"],
  ["ternera","terneras","carnes"],["filete de ternera","filetes de ternera","carnes"],
  ["entrecot","entrecots","carnes"],["solomillo","solomillos","carnes"],
  ["chuletón","chuletones","carnes"],["chuleta","chuletas","carnes"],
  ["costilla de ternera","costillas de ternera","carnes"],
  ["ossobuco","ossobucos","carnes"],["redondo de ternera","redondos de ternera","carnes"],
  ["falda de ternera","faldas de ternera","carnes"],["morcillo","morcillos","carnes"],
  ["aguja de ternera","agujas de ternera","carnes"],["lomo bajo","lomos bajos","carnes"],
  ["lomo alto","lomos altos","carnes"],["picaña","picañas","carnes"],
  ["vacío","vacíos","carnes"],["babilla","babillas","carnes"],
  ["cerdo","cerdos","carnes"],["lomo de cerdo","lomos de cerdo","carnes"],
  ["solomillo de cerdo","solomillos de cerdo","carnes"],
  ["secreto ibérico","secretos ibéricos","carnes"],["presa ibérica","presas ibéricas","carnes"],
  ["pluma ibérica","plumas ibéricas","carnes"],["lagarto ibérico","lagartos ibéricos","carnes"],
  ["costilla de cerdo","costillas de cerdo","carnes"],
  ["panceta","pancetas","carnes"],["papada","papadas","carnes"],
  ["codillo","codillos","carnes"],["manitas de cerdo","manitas de cerdo","carnes"],
  ["carrillada","carrilladas","carnes"],["presa de cerdo","presas de cerdo","carnes"],
  ["aguja de cerdo","agujas de cerdo","carnes"],
  ["hamburguesa","hamburguesas","carnes"],["carne picada","carnes picadas","carnes"],
  ["carne picada mixta","carnes picadas mixtas","carnes"],
  ["albóndiga","albóndigas","carnes"],["escalope","escalopes","carnes"],
  ["pavo","pavos","carnes"],["pechuga de pavo","pechugas de pavo","carnes"],
  ["filete de pavo","filetes de pavo","carnes"],
  ["cordero","corderos","carnes"],["pierna de cordero","piernas de cordero","carnes"],
  ["paletilla de cordero","paletillas de cordero","carnes"],
  ["chuleta de cordero","chuletas de cordero","carnes"],
  ["chuletillas de cordero","chuletillas de cordero","carnes"],
  ["conejo","conejos","carnes"],["conejo troceado","conejos troceados","carnes"],
  ["cabrito","cabritos","carnes"],
  ["pato","patos","carnes"],["magret de pato","magrets de pato","carnes"],
  ["pechuga de pato","pechugas de pato","carnes"],
  ["codorniz","codornices","carnes"],["perdiz","perdices","carnes"],
  // CHARCUTERÍA Y EMBUTIDOS
  ["jamón","jamones","carnes"],
  ["jamón serrano","jamones serranos","carnes"],
  ["jamón ibérico","jamones ibéricos","carnes"],
  ["jamón cocido","jamones cocidos","carnes"],
  ["jamón york","jamones york","carnes"],
  ["paleta ibérica","paletas ibéricas","charcuteria"],
  ["lomo embuchado","lomos embuchados","charcuteria"],
  ["chorizo","chorizos","charcuteria"],["chorizo fresco","chorizos frescos","charcuteria"],
  ["chorizo extra","chorizos extra","charcuteria"],
  ["salchichón","salchichones","charcuteria"],
  ["fuet","fuets","charcuteria"],["chistorra","chistorras","charcuteria"],
  ["morcilla","morcillas","charcuteria"],["butifarra","butifarras","charcuteria"],
  ["longaniza","longanizas","charcuteria"],["sobrasada","sobrasadas","charcuteria"],
  ["salami","salamis","charcuteria"],["mortadela","mortadelas","charcuteria"],
  ["bacon","bacons","charcuteria"],["beicon","beicones","charcuteria"],
  ["salchicha","salchichas","charcuteria"],["salchicha de frankfurt","salchichas de frankfurt","charcuteria"],
  ["salchicha cocktail","salchichas cocktail","charcuteria"],
  ["pavo ahumado","pavos ahumados","charcuteria"],
  ["pechuga de pavo en lonchas","pechugas de pavo en lonchas","charcuteria"],
  ["fiambre","fiambres","charcuteria"],["cabeza de jabalí","cabezas de jabalí","charcuteria"],
  ["cecina","cecinas","charcuteria"],["bresaola","bresaolas","charcuteria"],
  // PESCADOS
  ["salmón","salmones","pescados"],["filete de salmón","filetes de salmón","pescados"],
  ["lomo de salmón","lomos de salmón","pescados"],["salmón ahumado","salmones ahumados","pescados"],
  ["atún","atunes","pescados"],["bonito","bonitos","pescados"],
  ["merluza","merluzas","pescados"],["filete de merluza","filetes de merluza","pescados"],
  ["rodaja de merluza","rodajas de merluza","pescados"],
  ["bacalao","bacalaos","pescados"],["bacalao desalado","bacalaos desalados","pescados"],
  ["bacalao salado","bacalaos salados","pescados"],["bacalao al punto de sal","bacalaos al punto de sal","pescados"],
  ["dorada","doradas","pescados"],["lubina","lubinas","pescados"],
  ["trucha","truchas","pescados"],["trucha arcoíris","truchas arcoíris","pescados"],
  ["rape","rapes","pescados"],["cola de rape","colas de rape","pescados"],
  ["pez espada","peces espada","pescados"],["emperador","emperadores","pescados"],
  ["rodaballo","rodaballos","pescados"],["lenguado","lenguados","pescados"],
  ["gallo","gallos","pescados"],["pescadilla","pescadillas","pescados"],
  ["boquerón","boquerones","pescados"],["anchoa","anchoas","pescados"],
  ["sardina","sardinas","pescados"],["caballa","caballas","pescados"],
  ["chicharro","chicharros","pescados"],["palometa","palometas","pescados"],
  ["jurel","jureles","pescados"],["salmonete","salmonetes","pescados"],
  ["besugo","besugos","pescados"],["corvina","corvinas","pescados"],
  ["mero","meros","pescados"],["urta","urtas","pescados"],
  ["pintarroja","pintarrojas","pescados"],["cazón","cazones","pescados"],
  // MARISCO
  ["gamba","gambas","marisco"],["gamba blanca","gambas blancas","marisco"],
  ["gamba roja","gambas rojas","marisco"],["gamba arrocera","gambas arroceras","marisco"],
  ["langostino","langostinos","marisco"],["langostino cocido","langostinos cocidos","marisco"],
  ["cigala","cigalas","marisco"],["langosta","langostas","marisco"],
  ["bogavante","bogavantes","marisco"],["nécora","nécoras","marisco"],
  ["centollo","centollos","marisco"],["buey de mar","bueyes de mar","marisco"],
  ["cangrejo","cangrejos","marisco"],["percebe","percebes","marisco"],
  ["mejillón","mejillones","marisco"],["almeja","almejas","marisco"],
  ["chirla","chirlas","marisco"],["berberecho","berberechos","marisco"],
  ["navaja","navajas","marisco"],["ostra","ostras","marisco"],
  ["vieira","vieiras","marisco"],["zamburiña","zamburiñas","marisco"],
  ["calamar","calamares","marisco"],["chipirón","chipirones","marisco"],
  ["sepia","sepias","marisco"],["jibia","jibias","marisco"],
  ["pulpo","pulpos","marisco"],["pota","potas","marisco"],
  ["surimi","surimis","marisco"],["palito de cangrejo","palitos de cangrejo","marisco"],
  // VERDURAS Y HORTALIZAS
  ["tomate","tomates","verduras"],["tomate pera","tomates pera","verduras"],
  ["tomate cherry","tomates cherry","verduras"],["tomate raf","tomates raf","verduras"],
  ["tomate kumato","tomates kumato","verduras"],["tomate verde","tomates verdes","verduras"],
  ["lechuga","lechugas","verduras"],["lechuga romana","lechugas romanas","verduras"],
  ["lechuga iceberg","lechugas iceberg","verduras"],["lechuga batavia","lechugas batavia","verduras"],
  ["cebolla","cebollas","verduras"],["cebolla morada","cebollas moradas","verduras"],
  ["cebolleta","cebolletas","verduras"],["cebollino","cebollinos","verduras"],
  ["chalota","chalotas","verduras"],
  ["ajo","ajos","verduras"],["ajo tierno","ajos tiernos","verduras"],["ajo negro","ajos negros","verduras"],
  ["patata","patatas","verduras"],["patata nueva","patatas nuevas","verduras"],
  ["boniato","boniatos","verduras"],["batata","batatas","verduras"],
  ["zanahoria","zanahorias","verduras"],["zanahoria baby","zanahorias baby","verduras"],
  ["pepino","pepinos","verduras"],["pepinillo","pepinillos","verduras"],
  ["pimiento","pimientos","verduras"],["pimiento rojo","pimientos rojos","verduras"],
  ["pimiento verde","pimientos verdes","verduras"],["pimiento amarillo","pimientos amarillos","verduras"],
  ["pimiento del padrón","pimientos del padrón","verduras"],
  ["pimiento morrón","pimientos morrones","verduras"],
  ["espinaca","espinacas","verduras"],["acelga","acelgas","verduras"],
  ["brócoli","brócolis","verduras"],["coliflor","coliflores","verduras"],
  ["col","coles","verduras"],["repollo","repollos","verduras"],
  ["col lombarda","coles lombardas","verduras"],["col rizada","coles rizadas","verduras"],
  ["kale","kales","verduras"],["coles de bruselas","coles de bruselas","verduras"],
  ["puerro","puerros","verduras"],["calabacín","calabacines","verduras"],
  ["calabaza","calabazas","verduras"],["berenjena","berenjenas","verduras"],
  ["seta","setas","verduras"],["champiñón","champiñones","verduras"],
  ["portobello","portobellos","verduras"],["shiitake","shiitakes","verduras"],
  ["boletus","boletus","verduras"],["seta ostra","setas ostra","verduras"],
  ["remolacha","remolachas","verduras"],["alcachofa","alcachofas","verduras"],
  ["espárrago","espárragos","verduras"],["espárrago verde","espárragos verdes","verduras"],
  ["espárrago blanco","espárragos blancos","verduras"],
  ["judía verde","judías verdes","verduras"],["vaina","vainas","verduras"],
  ["apio","apios","verduras"],["hinojo","hinojos","verduras"],
  ["nabo","nabos","verduras"],["chirivía","chirivías","verduras"],
  ["rabanito","rabanitos","verduras"],["rábano","rábanos","verduras"],
  ["endibia","endibias","verduras"],["escarola","escarolas","verduras"],
  ["canónigos","canónigos","verduras"],["rúcula","rúculas","verduras"],
  ["berro","berros","verduras"],["lombarda","lombardas","verduras"],
  ["maíz","maíces","verduras"],["maíz dulce","maíces dulces","verduras"],
  ["aguacate","aguacates","verduras"],["edamame","edamames","verduras"],
  ["pak choi","pak chois","verduras"],["borraja","borrajas","verduras"],
  ["cardo","cardos","verduras"],["grelo","grelos","verduras"],
  ["pimiento de asar","pimientos de asar","verduras"],["tirabeque","tirabeques","verduras"],
  // FRUTAS
  ["naranja","naranjas","frutas"],["naranja de mesa","naranjas de mesa","frutas"],
  ["naranja de zumo","naranjas de zumo","frutas"],
  ["manzana","manzanas","frutas"],["manzana golden","manzanas golden","frutas"],
  ["manzana fuji","manzanas fuji","frutas"],["manzana granny smith","manzanas granny smith","frutas"],
  ["manzana royal gala","manzanas royal gala","frutas"],
  ["plátano","plátanos","frutas"],["plátano de canarias","plátanos de canarias","frutas"],
  ["pera","peras","frutas"],["pera conferencia","peras conferencia","frutas"],
  ["pera limonera","peras limoneras","frutas"],
  ["uva","uvas","frutas"],["uva blanca","uvas blancas","frutas"],
  ["uva negra","uvas negras","frutas"],["uva sin pepitas","uvas sin pepitas","frutas"],
  ["limón","limones","frutas"],["lima","limas","frutas"],
  ["pomelo","pomelos","frutas"],["mandarina","mandarinas","frutas"],
  ["clementina","clementinas","frutas"],["kiwi","kiwis","frutas"],
  ["fresa","fresas","frutas"],["fresón","fresones","frutas"],
  ["frambuesa","frambuesas","frutas"],["arándano","arándanos","frutas"],
  ["mora","moras","frutas"],["grosella","grosellas","frutas"],
  ["cereza","cerezas","frutas"],["ciruela","ciruelas","frutas"],
  ["ciruela roja","ciruelas rojas","frutas"],["ciruela amarilla","ciruelas amarillas","frutas"],
  ["melocotón","melocotones","frutas"],["nectarina","nectarinas","frutas"],
  ["paraguayo","paraguayos","frutas"],["albaricoque","albaricoques","frutas"],
  ["higo","higos","frutas"],["breva","brevas","frutas"],
  ["granada","granadas","frutas"],["caqui","caquis","frutas"],
  ["membrillo","membrillos","frutas"],["chirimoya","chirimoyas","frutas"],
  ["mango","mangos","frutas"],["papaya","papayas","frutas"],
  ["piña","piñas","frutas"],["sandía","sandías","frutas"],
  ["melón","melones","frutas"],["melón piel de sapo","melones piel de sapo","frutas"],
  ["melón galia","melones galia","frutas"],
  ["coco","cocos","frutas"],["maracuyá","maracuyás","frutas"],
  ["lichi","lichis","frutas"],["níspero","nísperos","frutas"],
  ["dátil","dátiles","frutas"],["platano macho","platanos macho","frutas"],
  ["kumquat","kumquats","frutas"],
  // LEGUMBRES
  ["lenteja","lentejas","legumbres"],["lenteja pardina","lentejas pardinas","legumbres"],
  ["lenteja beluga","lentejas beluga","legumbres"],
  ["garbanzo","garbanzos","legumbres"],["garbanzo pedrosillano","garbanzos pedrosillanos","legumbres"],
  ["alubia","alubias","legumbres"],["alubia blanca","alubias blancas","legumbres"],
  ["judía blanca","judías blancas","legumbres"],["judía pinta","judías pintas","legumbres"],
  ["alubia roja","alubias rojas","legumbres"],["frijol","frijoles","legumbres"],
  ["guisante","guisantes","legumbres"],["haba","habas","legumbres"],
  ["soja","sojas","legumbres"],["tofu","tofus","legumbres"],
  ["cacahuete","cacahuetes","legumbres"],
  // ESPECIAS Y CONDIMENTOS
  ["sal","sales","especias"],["sal gorda","sales gordas","especias"],
  ["sal fina","sales finas","especias"],["sal marina","sales marinas","especias"],
  ["pimienta","pimientas","especias"],["pimienta negra","pimientas negras","especias"],
  ["pimienta blanca","pimientas blancas","especias"],
  ["orégano","oréganos","especias"],["tomillo","tomillos","especias"],
  ["romero","romeros","especias"],["albahaca","albahacas","especias"],
  ["perejil","perejiles","especias"],["cilantro","cilantros","especias"],
  ["comino","cominos","especias"],["canela","canelas","especias"],
  ["pimentón","pimentones","especias"],["pimentón dulce","pimentones dulces","especias"],
  ["pimentón picante","pimentones picantes","especias"],["pimentón de la vera","pimentones de la vera","especias"],
  ["curry","currys","especias"],["cúrcuma","cúrcumas","especias"],
  ["jengibre","jengibres","especias"],["azafrán","azafranados","especias"],
  ["cayena","cayenas","especias"],["paprika","paprikas","especias"],
  ["nuez moscada","nueces moscadas","especias"],["cardamomo","cardamomos","especias"],
  ["clavo","clavos","especias"],["laurel","laureles","especias"],
  ["eneldo","eneldos","especias"],["estragón","estragones","especias"],
  ["menta","mentas","especias"],["hierbabuena","hierbabuenas","especias"],
  ["mejorana","mejoranías","especias"],["herbes de provence","herbes de provence","especias"],
  // PANADERÍA Y BOLLERÍA
  ["pan","panes","panaderia"],["pan de molde","panes de molde","panaderia"],
  ["pan integral","panes integrales","panaderia"],["pan de centeno","panes de centeno","panaderia"],
  ["baguette","baguettes","panaderia"],["chapata","chapatas","panaderia"],
  ["hogaza","hogazas","panaderia"],["pan de pueblo","panes de pueblo","panaderia"],
  ["focaccia","focaccias","panaderia"],["pita","pitas","panaderia"],
  ["tortilla de trigo","tortillas de trigo","panaderia"],["wrap","wraps","panaderia"],
  ["panecillo","panecillos","panaderia"],["bollito","bollitos","panaderia"],
  ["tostada","tostadas","panaderia"],["biscote","biscotes","panaderia"],
  ["pan de hamburguesa","panes de hamburguesa","panaderia"],
  ["pan de hotdog","panes de hotdog","panaderia"],
  ["croissant","croissants","panaderia"],["napolitana","napolitanas","panaderia"],
  ["medialuna","medias lunas","panaderia"],["brioche","brioches","panaderia"],
  ["magdalena","magdalenas","panaderia"],["muffin","muffins","panaderia"],
  ["donut","donuts","panaderia"],["palmera","palmeras","panaderia"],
  ["ensaimada","ensaimadas","panaderia"],["berlina","berlinas","panaderia"],
  ["galleta","galletas","panaderia"],["galleta maría","galletas maría","panaderia"],
  ["galleta digestive","galletas digestive","panaderia"],
  ["galleta de avena","galletas de avena","panaderia"],
  ["bizcocho","bizcochos","panaderia"],["churro","churros","panaderia"],
  // DESPENSA
  ["arroz","arroces","despensa"],["arroz redondo","arroces redondos","despensa"],
  ["arroz largo","arroces largos","despensa"],["arroz basmati","arroces basmati","despensa"],
  ["arroz integral","arroces integrales","despensa"],["arroz bomba","arroces bomba","despensa"],
  ["pasta","pastas","despensa"],["espagueti","espaguetis","despensa"],
  ["macarrón","macarrones","despensa"],["penne","pennes","despensa"],
  ["fideo","fideos","despensa"],["tagliatelle","tagliatelles","despensa"],
  ["lasaña","lasañas","despensa"],["fusilli","fusillis","despensa"],
  ["pasta integral","pastas integrales","despensa"],
  ["aceite de oliva","aceites de oliva","despensa"],
  ["aceite de oliva virgen extra","aceites de oliva virgen extra","despensa"],
  ["aceite de girasol","aceites de girasol","despensa"],
  ["vinagre","vinagres","despensa"],["vinagre de vino","vinagres de vino","despensa"],
  ["vinagre de manzana","vinagres de manzana","despensa"],
  ["vinagre balsámico","vinagres balsámicos","despensa"],
  ["azúcar","azúcares","despensa"],["azúcar moreno","azúcares morenos","despensa"],
  ["azúcar glass","azúcares glass","despensa"],["edulcorante","edulcorantes","despensa"],
  ["miel","mieles","despensa"],["mermelada","mermeladas","despensa"],
  ["harina","harinas","despensa"],["harina de trigo","harinas de trigo","despensa"],
  ["harina integral","harinas integrales","despensa"],["harina de maíz","harinas de maíz","despensa"],
  ["levadura","levaduras","despensa"],["levadura química","levaduras químicas","despensa"],
  ["bicarbonato","bicarbonatos","despensa"],
  ["tomate frito","tomates fritos","despensa"],["tomate triturado","tomates triturados","despensa"],
  ["tomate natural","tomates naturales","despensa"],["tomate en lata","tomates en lata","despensa"],
  ["caldo","caldos","despensa"],["caldo de pollo","caldos de pollo","despensa"],
  ["caldo de carne","caldos de carne","despensa"],["caldo de verduras","caldos de verduras","despensa"],
  ["pastilla de caldo","pastillas de caldo","despensa"],
  ["conserva","conservas","despensa"],["lata de atún","latas de atún","despensa"],
  ["atún en lata","atunes en lata","despensa"],["sardina en lata","sardinas en lata","despensa"],
  ["mejillón en lata","mejillones en lata","despensa"],
  ["aceituna","aceitunas","despensa"],["aceituna verde","aceitunas verdes","despensa"],
  ["aceituna negra","aceitunas negras","despensa"],
  ["pepinillo","pepinillos","despensa"],
  ["nuez","nueces","despensa"],["almendra","almendras","despensa"],
  ["piñón","piñones","despensa"],["avellana","avellanas","despensa"],
  ["anacardo","anacardos","despensa"],["pistache","pistaches","despensa"],
  ["pistacho","pistachos","despensa"],["pasas","pasas","despensa"],
  ["orejones","orejones","despensa"],["dátil seco","dátiles secos","despensa"],
  ["cacao","cacaos","despensa"],["cacao en polvo","cacaos en polvo","despensa"],
  ["chocolate","chocolates","despensa"],["chocolate negro","chocolates negros","despensa"],
  ["chocolate con leche","chocolates con leche","despensa"],
  ["colacao","colacaos","despensa"],["nesquik","nesquiks","despensa"],
  ["café","cafés","despensa"],["café molido","cafés molidos","despensa"],
  ["café en grano","cafés en grano","despensa"],["café soluble","cafés solubles","despensa"],
  ["descafeinado","descafeinados","despensa"],["té","tés","despensa"],
  ["té verde","tés verdes","despensa"],["infusión","infusiones","despensa"],
  ["cereales","cereales","despensa"],["copos de avena","copos de avena","despensa"],
  ["avena","avenas","despensa"],["granola","granolas","despensa"],
  ["mayonesa","mayonesas","despensa"],["ketchup","ketchups","despensa"],
  ["mostaza","mostazas","despensa"],["salsa de soja","salsas de soja","despensa"],
  ["salsa worcestershire","salsas worcestershire","despensa"],
  ["tabasco","tabascos","despensa"],["salsa barbacoa","salsas barbacoa","despensa"],
  ["salsa pesto","salsas pesto","despensa"],
  ["levadura de panadero","levaduras de panadero","despensa"],
  ["pan rallado","panes rallados","despensa"],["harina de garbanzo","harinas de garbanzo","despensa"],
  // CONGELADOS
  ["guisante congelado","guisantes congelados","congelados"],
  ["judía verde congelada","judías verdes congeladas","congelados"],
  ["espinaca congelada","espinacas congeladas","congelados"],
  ["brócoli congelado","brócolis congelados","congelados"],
  ["zanahoria congelada","zanahorias congeladas","congelados"],
  ["menestra congelada","menestras congeladas","congelados"],
  ["merluza congelada","merluzas congeladas","congelados"],
  ["gamba congelada","gambas congeladas","congelados"],
  ["calamar congelado","calamares congelados","congelados"],
  ["pizza congelada","pizzas congeladas","congelados"],
  ["helado","helados","congelados"],["polo","polos","congelados"],
  ["croqueta congelada","croquetas congeladas","congelados"],
  ["patata frita congelada","patatas fritas congeladas","congelados"],
  // LIMPIEZA
  ["detergente","detergentes","limpieza"],["detergente en polvo","detergentes en polvo","limpieza"],
  ["detergente líquido","detergentes líquidos","limpieza"],
  ["cápsulas de lavadora","cápsulas de lavadora","limpieza"],
  ["suavizante","suavizantes","limpieza"],["lejía","lejías","limpieza"],
  ["limpiahogar","limpiahogares","limpieza"],["limpiacristales","limpiacristales","limpieza"],
  ["desengrasante","desengrasantes","limpieza"],["multiusos","multiusos","limpieza"],
  ["fregasuelos","fregasuelos","limpieza"],["lavavajillas","lavavajillas","limpieza"],
  ["pastilla lavavajillas","pastillas lavavajillas","limpieza"],
  ["bayeta","bayetas","limpieza"],["estropajo","estropajos","limpieza"],
  ["esponja","esponjas","limpieza"],["friegasuelos","friegasuelos","limpieza"],
  ["papel de cocina","papeles de cocina","limpieza"],
  ["papel higiénico","papeles higiénicos","limpieza"],
  ["servilleta","servilletas","limpieza"],["bolsa de basura","bolsas de basura","limpieza"],
  ["bolsa para aspiradora","bolsas para aspiradora","limpieza"],
  ["ambientador","ambientadores","limpieza"],["quitamanchas","quitamanchas","limpieza"],
  ["insecticida","insecticidas","limpieza"],["abrillantador","abrillantadores","limpieza"],
  // HIGIENE
  ["gel de ducha","geles de ducha","higiene"],["jabón","jabones","higiene"],
  ["jabón de manos","jabones de manos","higiene"],["jabón líquido","jabones líquidos","higiene"],
  // BEBIDAS NO ALCOHÓLICAS
  ["agua","aguas","bebidas"],["agua mineral","aguas minerales","bebidas"],
  ["agua con gas","aguas con gas","bebidas"],["agua del grifo","agua del grifo","bebidas"],
  ["zumo de naranja","zumos de naranja","bebidas"],["zumo de manzana","zumos de manzana","bebidas"],
  ["zumo de piña","zumos de piña","bebidas"],["zumo de melocotón","zumos de melocotón","bebidas"],
  ["zumo de tomate","zumos de tomate","bebidas"],["zumo multifrutas","zumos multifrutas","bebidas"],
  ["zumo de uva","zumos de uva","bebidas"],["néctar de frutas","néctares de frutas","bebidas"],
  ["refresco","refrescos","bebidas"],["cola","colas","bebidas"],["coca cola","coca colas","bebidas"],
  ["pepsi","pepsis","bebidas"],["fanta naranja","fantas naranja","bebidas"],
  ["fanta limón","fantas limón","bebidas"],["sprite","sprites","bebidas"],
  ["seven up","seven ups","bebidas"],["schweppes","schweppes","bebidas"],
  ["tónica","tónicas","bebidas"],["bitter","bitters","bebidas"],
  ["ginger ale","ginger ales","bebidas"],["agua con limón","aguas con limón","bebidas"],
  ["limonada","limonadas","bebidas"],["naranjada","naranjadas","bebidas"],
  ["horchata","horchatas","bebidas"],["granizado","granizados","bebidas"],
  ["té frío","tés fríos","bebidas"],["té helado","tés helados","bebidas"],
  ["ice tea","ice teas","bebidas"],["kombucha","kombuchas","bebidas"],
  ["bebida energética","bebidas energéticas","bebidas"],["red bull","red bulls","bebidas"],
  ["monster","monsters","bebidas"],["aquarius","aquarius","bebidas"],
  ["powerade","powerades","bebidas"],["isotónico","isotónicos","bebidas"],
  ["batido de cacao","batidos de cacao","bebidas"],["batido de vainilla","batidos de vainilla","bebidas"],
  ["cacao en polvo para beber","cacaos en polvo","bebidas"],
  // BEBIDAS ALCOHÓLICAS — VINOS
  ["vino","vinos","bebidas"],["vino tinto","vinos tintos","bebidas"],
  ["vino blanco","vinos blancos","bebidas"],["vino rosado","vinos rosados","bebidas"],
  ["vino espumoso","vinos espumosos","bebidas"],["cava","cavas","bebidas"],
  ["champán","champanes","bebidas"],["prosecco","proseccos","bebidas"],
  ["rioja","riojas","bebidas"],["ribera del duero","riberas del duero","bebidas"],
  ["albariño","albariños","bebidas"],["verdejo","verdejos","bebidas"],
  ["rueda","ruedas","bebidas"],["rías baixas","rías baixas","bebidas"],
  ["jerez","jerez","bebidas"],["manzanilla","manzanillas","bebidas"],
  ["fino","finos","bebidas"],["amontillado","amontillados","bebidas"],
  ["oloroso","olorosos","bebidas"],["pedro ximénez","pedro ximénez","bebidas"],
  // CERVEZAS
  ["cerveza","cervezas","bebidas"],["cerveza rubia","cervezas rubias","bebidas"],
  ["cerveza tostada","cervezas tostadas","bebidas"],["cerveza negra","cervezas negras","bebidas"],
  ["cerveza sin alcohol","cervezas sin alcohol","bebidas"],["cerveza artesanal","cervezas artesanales","bebidas"],
  ["mahou","mahous","bebidas"],["estrella damm","estrellas damm","bebidas"],
  ["cruzcampo","cruzcampos","bebidas"],["alhambra","alhambras","bebidas"],
  ["guinness","guinness","bebidas"],["coronita","coronitas","bebidas"],
  ["heineken","heinekens","bebidas"],["voll damm","voll damms","bebidas"],
  // DESTILADOS Y LICORES
  ["whisky","whiskys","bebidas"],["bourbon","bourbons","bebidas"],
  ["ron","rones","bebidas"],["ron blanco","rones blancos","bebidas"],
  ["ron añejo","rones añejos","bebidas"],
  ["vodka","vodkas","bebidas"],["gin","gins","bebidas"],
  ["ginebra","ginebras","bebidas"],["tequila","tequilas","bebidas"],
  ["mezcal","mezcales","bebidas"],["brandy","brandys","bebidas"],
  ["coñac","coñacs","bebidas"],["armagnac","armagnacs","bebidas"],
  ["calvados","calvados","bebidas"],
  ["pisco","piscos","bebidas"],["cachaza","cachazas","bebidas"],
  ["sake","sakes","bebidas"],["baijiu","baijius","bebidas"],
  // LICORES Y DIGESTIVOS
  ["licor","licores","bebidas"],["amaretto","amarettos","bebidas"],
  ["baileys","baileys","bebidas"],["kahlúa","kahlúas","bebidas"],
  ["cointreau","cointreaus","bebidas"],["triple seco","triples secos","bebidas"],
  ["limoncello","limoncellos","bebidas"],["pacharán","pacharanes","bebidas"],
  ["orujo","orujos","bebidas"],["orujo de hierbas","orujos de hierbas","bebidas"],
  ["anís","anises","bebidas"],["anís dulce","anises dulces","bebidas"],
  ["anís seco","anises secos","bebidas"],["sambuca","sambucas","bebidas"],
  ["grappa","grappas","bebidas"],["marc","marcs","bebidas"],
  ["aperol","aperols","bebidas"],["campari","camparis","bebidas"],
  ["vermut","vermuts","bebidas"],["martini","martinis","bebidas"],
  ["chartreuse","chartreuses","bebidas"],["drambuie","drambuies","bebidas"],
  ["jägermeister","jägermeisters","bebidas"],["fernet","fernets","bebidas"],
  // ESPIRITUOSOS ESPAÑOLES
  ["pacharan navarro","pacharanes navarros","bebidas"],
  ["hierbas ibicencas","hierbas ibicencas","bebidas"],
  ["licor 43","licor 43","bebidas"],["torres 10","torres 10","bebidas"],
  ["soberano","soberanos","bebidas"],["carlos i","carlos i","bebidas"],
  // COMBINADOS Y MIXERS
  ["sangría","sangrías","bebidas"],["clara","claras","bebidas"],
  ["tinto de verano","tintos de verano","bebidas"],
  ["sidra","sidras","bebidas"],["sidra asturiana","sidras asturianas","bebidas"],
  ["agua de coco","aguas de coco","bebidas"],
  ["leche de coco","leches de coco","bebidas"],
  ["sirope","siropes","bebidas"],["sirope de fresa","siropes de fresa","bebidas"],
  ["sirope de caramelo","siropes de caramelo","bebidas"],
  ["jarabe de arce","jarabes de arce","bebidas"],
  ["champú","champús","higiene"],["champú anticaspa","champús anticaspa","higiene"],
  ["acondicionador","acondicionadores","higiene"],["mascarilla capilar","mascarillas capilares","higiene"],
  ["desodorante","desodorantes","higiene"],["antitranspirante","antitranspirantes","higiene"],
  ["pasta de dientes","pastas de dientes","higiene"],["dentífrico","dentífricos","higiene"],
  ["cepillo de dientes","cepillos de dientes","higiene"],
  ["hilo dental","hilos dentales","higiene"],["enjuague bucal","enjuagues bucales","higiene"],
  ["maquinilla de afeitar","maquinillas de afeitar","higiene"],
  ["espuma de afeitar","espumas de afeitar","higiene"],
  ["crema hidratante","cremas hidratantes","higiene"],["loción corporal","lociones corporales","higiene"],
  ["protector solar","protectores solares","higiene"],
  ["colonia","colonias","higiene"],["perfume","perfumes","higiene"],
  ["compresa","compresas","higiene"],["tampón","tampones","higiene"],
  ["copa menstrual","copas menstruales","higiene"],
  ["pañal","pañales","higiene"],["toallita","toallitas","higiene"],
  ["algodón","algodones","higiene"],["bastoncillo","bastoncillos","higiene"],
  ["pañuelo","pañuelos","higiene"],["pañuelo de papel","pañuelos de papel","higiene"],
  ["tiritas","tiritas","higiene"],["venda","vendas","higiene"],
  ["paracetamol","paracetamoles","higiene"],["ibuprofeno","ibuprofenos","higiene"],
];

// ── Construir mapa de formas ──────────────────────────────────
const FORMAS = {};
for(const [sg,pl,cat] of DICCIONARIO){
  FORMAS[sg.toLowerCase()]={singular:sg,plural:pl,categoria:cat};
  FORMAS[pl.toLowerCase()]={singular:sg,plural:pl,categoria:cat};
}

// Palabras clave extra para detección por contexto
const KEYWORDS_EXTRA = {
  lacteos:["queso de oveja","cuñete","torta del casar","manchego","tetilla","zamorano","idiazabal"],
  carnes:["jarrete","tapa de ternera","contratapa","tapilla","espaldilla","osobuco","falsa costilla"],
  charcuteria:["embutido","fiambre","loncha","lomo curado","cabecero de lomo","papada curada"],
  pescados:["lubrigante","fletán","tilapia","barbo","lucio","carpa","reo","panga"],
  marisco:["navajas","concha fina","coquina","tellina","longueirón"],
  verduras:["berza","tagarnina","silvestres","ajoporro","ñora","piquillos","guindilla"],
  frutas:["paraguayo","nectarón","melocotón de viña","níspola","pitahaya","carambola"],
  legumbres:["lenteja de la armuña","judión","caparrón","alubia de tolosa"],
  especias:["ras el hanout","za'atar","berbere","garam masala","cinco especias","mezcla provenzal"],
  panaderia:["mollete","bollo","telera","pico","regaña","regañá","colines","picos camperos"],
  despensa:["sofrito","fritada","mojo","alioli","romesco","salsa vizcaína","paella","fideuá"],
  congelados:["lasaña congelada","canelón","varitas de pescado","nuggets","edamame congelado"],
  limpieza:["escoba","fregona","cubo","recogedor","guantes de limpieza","fibra"],
  higiene:["mascarilla facial","crema de manos","agua de colonia","after shave","loción"],
};

function normalizar(n){return FORMAS[n.toLowerCase().trim()]||null;}
function detectarCategoria(nombre){
  const n=nombre.toLowerCase();
  if(FORMAS[n])return FORMAS[n].categoria;
  for(const[cat,words]of Object.entries(KEYWORDS_EXTRA))
    if(words.some(w=>n.includes(w)||w.includes(n)))return cat;
  // Heurísticas adicionales
  if(/\b(filete|lomo|pechuga|muslo|costilla|solomillo|chuleta|chuletón)\b/.test(n))return"carnes";
  if(/\b(fresco|congelad|ahumad)\b/.test(n)&&/\b(merluza|salmón|dorada|lubina|bacalao)\b/.test(n))return"pescados";
  if(/\b(gambas|langostinos|mejillones|almejas|calamares|pulpo)\b/.test(n))return"marisco";
  if(/\b(chorizo|salchich|morcilla|butifarra|fuet|sobrasada|bacon|lonchas)\b/.test(n))return"charcuteria";
  if(/\b(congelad)\b/.test(n))return"congelados";
  return"otros";
}

const TODAS_FORMAS=Object.keys(FORMAS).filter(w=>!w.includes(" "));

function levenshtein(a,b){
  const m=a.length,n=b.length,dp=Array.from({length:m+1},(_,i)=>Array.from({length:n+1},(_,j)=>i===0?j:j===0?i:0));
  for(let i=1;i<=m;i++)for(let j=1;j<=n;j++)dp[i][j]=a[i-1]===b[j-1]?dp[i-1][j-1]:1+Math.min(dp[i-1][j],dp[i][j-1],dp[i-1][j-1]);
  return dp[m][n];
}
function corregir(nombre){
  const p=nombre.toLowerCase().trim();
  // Exact match — no correction needed
  if(FORMAS[p])return{texto:nombre,cambio:false,candidatos:[]};
  // Too short to correct safely (≤4 chars: riesgo alto de falso positivo)
  if(p.length<=4)return{texto:nombre,cambio:false,candidatos:[]};
  
  // Collect ALL candidates within strict distance threshold
  const candidatos=[];
  for(const w of TODAS_FORMAS){
    // Length diff must be ≤2 (muy restrictivo)
    if(Math.abs(w.length-p.length)>2)continue;
    const d=levenshtein(p,w);
    // Only distance 1 for short words (5-6 chars), distance ≤2 for longer
    const maxDist=p.length<=6?1:2;
    if(d<=maxDist){
      candidatos.push({word:w,dist:d,singular:FORMAS[w].singular,categoria:FORMAS[w].categoria});
    }
  }
  
  if(candidatos.length===0)return{texto:nombre,cambio:false,candidatos:[]};
  
  // Sort by distance, then alphabetically
  candidatos.sort((a,b)=>a.dist-b.dist||a.singular.localeCompare(b.singular));
  
  // Remove duplicates by singular
  const vistos=new Set();
  const unicos=candidatos.filter(c=>{if(vistos.has(c.singular))return false;vistos.add(c.singular);return true;});
  
  // If only one candidate with distance 1 — auto-correct silently
  if(unicos.length===1&&unicos[0].dist===1){
    return{texto:unicos[0].singular,cambio:true,original:nombre,candidatos:[]};
  }
  
  // Multiple candidates OR distance>1 — ask the user to choose
  if(unicos.length>0){
    return{texto:nombre,cambio:false,candidatos:unicos,original:nombre,necesitaEleccion:true};
  }
  
  return{texto:nombre,cambio:false,candidatos:[]};
}

// ── SEGMENTACIÓN INTELIGENTE SIN COMAS ──────────────────────────
// Intenta dividir una cadena sin comas en productos individuales
// usando el diccionario como referencia
function segmentarSinComas(texto){
  const palabras=texto.trim().toLowerCase().split(/\s+/);
  const n=palabras.length;
  // DP: encontrar la segmentación que maximice el número de tokens conocidos
  const dp=Array(n+1).fill(null);
  dp[0]={coste:0,prev:0,segmento:""};
  for(let i=1;i<=n;i++){
    dp[i]={coste:Infinity,prev:i-1,segmento:palabras.slice(i-1,i).join(" ")};
    // Probar segmentos de longitud 1 a 4
    for(let len=1;len<=Math.min(4,i);len++){
      const seg=palabras.slice(i-len,i).join(" ");
      const enDic=!!FORMAS[seg];
      // También probar corrección
      const correg=enDic?seg:null;
      const costeBase=(dp[i-len]||{}).coste||Infinity;
      const costeAct=enDic?costeBase:costeBase+1;
      if(costeAct<dp[i].coste){
        dp[i]={coste:costeAct,prev:i-len,segmento:seg,conocido:enDic};
      }
    }
  }
  // Reconstruir segmentos
  const segs=[];
  let pos=n;
  while(pos>0&&dp[pos]){
    segs.unshift(dp[pos].segmento);
    pos=dp[pos].prev;
  }
  return segs;
}

function parsearTexto(texto){
  // Primero separar por separadores explícitos
  const partesRaw=texto.split(/,|;|\n|\.(?:\s|$)/gi).map(p=>p.trim()).filter(p=>p.length>1);
  const numP={uno:1,una:1,dos:2,tres:3,cuatro:4,cinco:5,seis:6};
  const conj=/^(\s*y\s+|\s*también\s+|\s*e\s+)/i;

  const resultado=[];

  for(const parteOrig of partesRaw){
    // Separar por "y" / "también" si existen
    const subPartes=parteOrig.split(/\sy\s|\stambién\s|\se\s/i).map(p=>p.trim()).filter(p=>p.length>1);

    for(let parte of subPartes){
      parte=parte.replace(/^(necesito|falta|me falta|comprar|quiero|me faltan|faltan|también|y )\s*/gi,"").trim();
      if(parte.length<2)continue;

      let cantidad=1,unidad="ud",nombre=parte;
      const m1=parte.match(/^(\d+(?:[.,]\d+)?)\s*(kg|g|l|ml|litros?|kilos?|ud\.?)?\s*(?:de\s+)?(.+)/i);
      if(m1){
        cantidad=parseFloat(m1[1].replace(",","."));
        const u=(m1[2]||"").toLowerCase();
        if(u.startsWith("kg")||u.startsWith("kilo"))unidad="kg";
        else if(u==="g")unidad="g";
        else if(u.startsWith("l")||u.startsWith("litro"))unidad="L";
        else if(u==="ml")unidad="ml";
        nombre=m1[3].trim();
      } else {
        const m2=parte.match(/^(uno|una|dos|tres|cuatro|cinco|seis)\s+(.+)/i);
        if(m2){cantidad=numP[m2[1].toLowerCase()]||1;nombre=m2[2].trim();}
      }

      // ¿Está directamente en el diccionario?
      const normDirecto=normalizar(nombre);
      if(normDirecto){
        resultado.push({
          singular:normDirecto.singular,plural:normDirecto.plural,nombre:normDirecto.singular,
          cantidad,unidad,categoria:normDirecto.categoria,corregido:false
        });
        continue;
      }

      // ¿Tiene múltiples palabras y NO hay coma? → intentar segmentar
      const palabras=nombre.split(/\s+/);
      if(palabras.length>=2){
        const segs=segmentarSinComas(nombre);
        // Si se encontraron ≥2 segmentos conocidos → separar
        const segsConocidos=segs.filter(s=>FORMAS[s.toLowerCase()]);
        if(segsConocidos.length>=2){
          for(const seg of segs){
            const norm=normalizar(seg);
            if(!norm)continue;
            resultado.push({
              singular:norm.singular,plural:norm.plural,nombre:norm.singular,
              cantidad:1,unidad:"ud",categoria:norm.categoria,corregido:false,
              autoSeparado:true
            });
          }
          continue;
        }
      }

      // Corrección ortográfica
      const c=corregir(nombre);
      if(c.necesitaEleccion){
        resultado.push({singular:nombre,plural:nombre+"s",nombre,cantidad,unidad,categoria:detectarCategoria(nombre),corregido:false,necesitaEleccion:true,candidatos:c.candidatos,original:nombre});
      } else {
        nombre=c.texto;
        const norm=normalizar(nombre);
        const singular=norm?norm.singular:nombre.charAt(0).toUpperCase()+nombre.slice(1).toLowerCase();
        const plural=norm?norm.plural:nombre+"s";
        const categoria=norm?norm.categoria:detectarCategoria(nombre);
        // Pescados y marisco siempre en unidades
        const unidadFinal=(categoria==="pescados"||categoria==="marisco")?"ud":unidad;
        resultado.push({singular,plural,nombre:singular,cantidad,unidad:unidadFinal,categoria,corregido:c.cambio,original:c.original});
      }
    }
  }
  return resultado.filter(Boolean);
}

const PREGUNTAS=[
  {cat:"lacteos",p:"🥛 ¿Te falta algo de lácteos o huevos?"},{cat:"carnes",p:"🥩 ¿Necesitas carne fresca?"},
  {cat:"charcuteria",p:"🍖 ¿Y embutidos o charcutería?"},{cat:"pescados",p:"🐟 ¿Pescado?"},
  {cat:"marisco",p:"🦐 ¿Marisco?"},{cat:"verduras",p:"🥦 ¿Qué verduras te faltan?"},
  {cat:"frutas",p:"🍎 ¿Necesitas fruta?"},{cat:"legumbres",p:"🫘 ¿Legumbres?"},
  {cat:"especias",p:"🧂 ¿Alguna especia o condimento?"},{cat:"panaderia",p:"🍞 ¿Te queda pan?"},
  {cat:"despensa",p:"🫙 ¿Algo de despensa?"},{cat:"congelados",p:"🧊 ¿Congelados?"},
  {cat:"limpieza",p:"🧹 ¿Productos de limpieza?"},{cat:"higiene",p:"🧴 ¿Algo de higiene?"},
];
const SUGERENCIAS=["Leche, pan y huevos","Tomates cebolla ajo","Salmón gambas merluza","Revisar por categorías"];

// ── Recetas base ─────────────────────────────────────────────
const RECETAS_BASE = {
  "paella": [
    {nombre:"arroz bomba",cantidad:400,unidad:"g",categoria:"despensa"},
    {nombre:"pollo",cantidad:500,unidad:"g",categoria:"carnes"},
    {nombre:"gamba",cantidad:1,unidad:"ud",categoria:"marisco"},
    {nombre:"mejillón",cantidad:1,unidad:"ud",categoria:"marisco"},
    {nombre:"tomate",cantidad:2,unidad:"ud",categoria:"verduras"},
    {nombre:"pimiento rojo",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"cebolla",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"ajo",cantidad:4,unidad:"ud",categoria:"verduras"},
    {nombre:"pimentón dulce",cantidad:1,unidad:"tsp",categoria:"especias"},
    {nombre:"azafrán",cantidad:1,unidad:"ud",categoria:"especias"},
    {nombre:"aceite de oliva",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"caldo de pollo",cantidad:1,unidad:"ud",categoria:"despensa"},
  ],
  "tortilla de patatas": [
    {nombre:"huevo",cantidad:6,unidad:"ud",categoria:"lacteos"},
    {nombre:"patata",cantidad:4,unidad:"ud",categoria:"verduras"},
    {nombre:"cebolla",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"aceite de oliva",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
  ],
  "gazpacho": [
    {nombre:"tomate",cantidad:1,unidad:"kg",categoria:"verduras"},
    {nombre:"pepino",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"pimiento verde",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"ajo",cantidad:2,unidad:"ud",categoria:"verduras"},
    {nombre:"cebolla",cantidad:0.5,unidad:"ud",categoria:"verduras"},
    {nombre:"aceite de oliva virgen extra",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"vinagre de vino",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
  ],
  "fabada": [
    {nombre:"alubia blanca",cantidad:500,unidad:"g",categoria:"legumbres"},
    {nombre:"chorizo",cantidad:200,unidad:"g",categoria:"charcuteria"},
    {nombre:"morcilla",cantidad:200,unidad:"g",categoria:"charcuteria"},
    {nombre:"bacon",cantidad:150,unidad:"g",categoria:"charcuteria"},
    {nombre:"cebolla",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"ajo",cantidad:3,unidad:"ud",categoria:"verduras"},
    {nombre:"pimentón dulce",cantidad:1,unidad:"tsp",categoria:"especias"},
    {nombre:"laurel",cantidad:2,unidad:"ud",categoria:"especias"},
    {nombre:"aceite de oliva",cantidad:1,unidad:"ud",categoria:"despensa"},
  ],
  "lentejas": [
    {nombre:"lenteja",cantidad:400,unidad:"g",categoria:"legumbres"},
    {nombre:"chorizo",cantidad:150,unidad:"g",categoria:"charcuteria"},
    {nombre:"zanahoria",cantidad:2,unidad:"ud",categoria:"verduras"},
    {nombre:"patata",cantidad:2,unidad:"ud",categoria:"verduras"},
    {nombre:"cebolla",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"ajo",cantidad:2,unidad:"ud",categoria:"verduras"},
    {nombre:"tomate",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"pimiento verde",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"pimentón dulce",cantidad:1,unidad:"tsp",categoria:"especias"},
    {nombre:"aceite de oliva",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"laurel",cantidad:1,unidad:"ud",categoria:"especias"},
  ],
  "croquetas": [
    {nombre:"leche",cantidad:1,unidad:"L",categoria:"lacteos"},
    {nombre:"harina",cantidad:100,unidad:"g",categoria:"despensa"},
    {nombre:"mantequilla",cantidad:80,unidad:"g",categoria:"lacteos"},
    {nombre:"jamón",cantidad:200,unidad:"g",categoria:"carnes"},
    {nombre:"nuez moscada",cantidad:1,unidad:"ud",categoria:"especias"},
    {nombre:"huevo",cantidad:2,unidad:"ud",categoria:"lacteos"},
    {nombre:"pan rallado",cantidad:200,unidad:"g",categoria:"despensa"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
  ],
  "pasta carbonara": [
    {nombre:"espagueti",cantidad:400,unidad:"g",categoria:"despensa"},
    {nombre:"bacon",cantidad:200,unidad:"g",categoria:"charcuteria"},
    {nombre:"huevo",cantidad:4,unidad:"ud",categoria:"lacteos"},
    {nombre:"queso parmesano",cantidad:100,unidad:"g",categoria:"lacteos"},
    {nombre:"pimienta negra",cantidad:1,unidad:"tsp",categoria:"especias"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
  ],
  "ensalada césar": [
    {nombre:"lechuga romana",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"pechuga de pollo",cantidad:300,unidad:"g",categoria:"carnes"},
    {nombre:"queso parmesano",cantidad:50,unidad:"g",categoria:"lacteos"},
    {nombre:"pan",cantidad:2,unidad:"ud",categoria:"panaderia"},
    {nombre:"ajo",cantidad:2,unidad:"ud",categoria:"verduras"},
    {nombre:"limón",cantidad:1,unidad:"ud",categoria:"frutas"},
    {nombre:"aceite de oliva",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"mayonesa",cantidad:1,unidad:"ud",categoria:"despensa"},
  ],
  "cocido madrileño": [
    {nombre:"garbanzo",cantidad:500,unidad:"g",categoria:"legumbres"},
    {nombre:"pollo entero",cantidad:1,unidad:"ud",categoria:"carnes"},
    {nombre:"ternera",cantidad:300,unidad:"g",categoria:"carnes"},
    {nombre:"chorizo",cantidad:200,unidad:"g",categoria:"charcuteria"},
    {nombre:"morcilla",cantidad:150,unidad:"g",categoria:"charcuteria"},
    {nombre:"bacon",cantidad:150,unidad:"g",categoria:"charcuteria"},
    {nombre:"patata",cantidad:3,unidad:"ud",categoria:"verduras"},
    {nombre:"zanahoria",cantidad:2,unidad:"ud",categoria:"verduras"},
    {nombre:"col",cantidad:0.5,unidad:"ud",categoria:"verduras"},
    {nombre:"nabo",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"fideos",cantidad:100,unidad:"g",categoria:"despensa"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
  ],
  "crema de verduras": [
    {nombre:"calabaza",cantidad:500,unidad:"g",categoria:"verduras"},
    {nombre:"zanahoria",cantidad:2,unidad:"ud",categoria:"verduras"},
    {nombre:"patata",cantidad:2,unidad:"ud",categoria:"verduras"},
    {nombre:"puerro",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"cebolla",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"nata para cocinar",cantidad:1,unidad:"ud",categoria:"lacteos"},
    {nombre:"caldo de verduras",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"aceite de oliva",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
  ],
  "pisto": [
    {nombre:"calabacín",cantidad:2,unidad:"ud",categoria:"verduras"},
    {nombre:"berenjena",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"pimiento rojo",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"pimiento verde",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"tomate",cantidad:3,unidad:"ud",categoria:"verduras"},
    {nombre:"cebolla",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"ajo",cantidad:2,unidad:"ud",categoria:"verduras"},
    {nombre:"aceite de oliva",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
    {nombre:"azúcar",cantidad:1,unidad:"tsp",categoria:"despensa"},
  ],
  "bacalao al pil pil": [
    {nombre:"bacalao desalado",cantidad:2,unidad:"ud",categoria:"pescados"},
    {nombre:"ajo",cantidad:6,unidad:"ud",categoria:"verduras"},
    {nombre:"guindilla",cantidad:2,unidad:"ud",categoria:"especias"},
    {nombre:"aceite de oliva virgen extra",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"perejil",cantidad:1,unidad:"ud",categoria:"especias"},
  ],
  "pulpo a la gallega": [
    {nombre:"pulpo",cantidad:1,unidad:"ud",categoria:"marisco"},
    {nombre:"patata",cantidad:4,unidad:"ud",categoria:"verduras"},
    {nombre:"pimentón de la vera",cantidad:1,unidad:"ud",categoria:"especias"},
    {nombre:"aceite de oliva virgen extra",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"sal gorda",cantidad:1,unidad:"ud",categoria:"especias"},
  ],
  "albóndigas": [
    {nombre:"carne picada mixta",cantidad:600,unidad:"g",categoria:"carnes"},
    {nombre:"huevo",cantidad:2,unidad:"ud",categoria:"lacteos"},
    {nombre:"pan rallado",cantidad:80,unidad:"g",categoria:"despensa"},
    {nombre:"ajo",cantidad:2,unidad:"ud",categoria:"verduras"},
    {nombre:"perejil",cantidad:1,unidad:"ud",categoria:"especias"},
    {nombre:"tomate frito",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"cebolla",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"harina",cantidad:50,unidad:"g",categoria:"despensa"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
    {nombre:"pimienta negra",cantidad:1,unidad:"tsp",categoria:"especias"},
  ],
  "merluza en salsa verde": [
    {nombre:"merluza",cantidad:2,unidad:"ud",categoria:"pescados"},
    {nombre:"ajo",cantidad:4,unidad:"ud",categoria:"verduras"},
    {nombre:"perejil",cantidad:1,unidad:"ud",categoria:"especias"},
    {nombre:"harina",cantidad:2,unidad:"tbsp",categoria:"despensa"},
    {nombre:"aceite de oliva",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"caldo de pescado",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"guisante",cantidad:100,unidad:"g",categoria:"legumbres"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
  ],
  "pollo al ajillo": [
    {nombre:"pollo",cantidad:1,unidad:"ud",categoria:"carnes"},
    {nombre:"ajo",cantidad:8,unidad:"ud",categoria:"verduras"},
    {nombre:"vino blanco",cantidad:200,unidad:"ml",categoria:"despensa"},
    {nombre:"aceite de oliva",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"romero",cantidad:2,unidad:"ud",categoria:"especias"},
    {nombre:"laurel",cantidad:2,unidad:"ud",categoria:"especias"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
    {nombre:"pimienta negra",cantidad:1,unidad:"tsp",categoria:"especias"},
  ],
  "huevos rotos": [
    {nombre:"patata",cantidad:4,unidad:"ud",categoria:"verduras"},
    {nombre:"huevo",cantidad:4,unidad:"ud",categoria:"lacteos"},
    {nombre:"jamón",cantidad:150,unidad:"g",categoria:"carnes"},
    {nombre:"aceite de oliva",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
  ],
  "migas": [
    {nombre:"pan",cantidad:400,unidad:"g",categoria:"panaderia"},
    {nombre:"chorizo",cantidad:200,unidad:"g",categoria:"charcuteria"},
    {nombre:"bacon",cantidad:150,unidad:"g",categoria:"charcuteria"},
    {nombre:"ajo",cantidad:4,unidad:"ud",categoria:"verduras"},
    {nombre:"pimentón dulce",cantidad:1,unidad:"tsp",categoria:"especias"},
    {nombre:"aceite de oliva",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
  ],
  "gazpacho andaluz": [
    {nombre:"tomate",cantidad:1,unidad:"kg",categoria:"verduras"},
    {nombre:"pepino",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"pimiento verde",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"ajo",cantidad:2,unidad:"ud",categoria:"verduras"},
    {nombre:"cebolla",cantidad:0.5,unidad:"ud",categoria:"verduras"},
    {nombre:"aceite de oliva virgen extra",cantidad:100,unidad:"ml",categoria:"despensa"},
    {nombre:"vinagre de vino",cantidad:2,unidad:"tbsp",categoria:"despensa"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
  ],
  "salmorejo": [
    {nombre:"tomate",cantidad:1,unidad:"kg",categoria:"verduras"},
    {nombre:"pan",cantidad:200,unidad:"g",categoria:"panaderia"},
    {nombre:"ajo",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"aceite de oliva virgen extra",cantidad:100,unidad:"ml",categoria:"despensa"},
    {nombre:"vinagre de vino",cantidad:1,unidad:"tbsp",categoria:"despensa"},
    {nombre:"huevo",cantidad:2,unidad:"ud",categoria:"lacteos"},
    {nombre:"jamón",cantidad:100,unidad:"g",categoria:"carnes"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
  ],
  "arroz con leche": [
    {nombre:"arroz redondo",cantidad:200,unidad:"g",categoria:"despensa"},
    {nombre:"leche",cantidad:1,unidad:"L",categoria:"lacteos"},
    {nombre:"azúcar",cantidad:150,unidad:"g",categoria:"despensa"},
    {nombre:"canela",cantidad:1,unidad:"ud",categoria:"especias"},
    {nombre:"limón",cantidad:1,unidad:"ud",categoria:"frutas"},
    {nombre:"mantequilla",cantidad:30,unidad:"g",categoria:"lacteos"},
  ],
  "bizcocho": [
    {nombre:"harina",cantidad:250,unidad:"g",categoria:"despensa"},
    {nombre:"azúcar",cantidad:200,unidad:"g",categoria:"despensa"},
    {nombre:"huevo",cantidad:3,unidad:"ud",categoria:"lacteos"},
    {nombre:"aceite de girasol",cantidad:200,unidad:"ml",categoria:"despensa"},
    {nombre:"leche",cantidad:200,unidad:"ml",categoria:"lacteos"},
    {nombre:"levadura química",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
  ],
  "patatas bravas": [
    {nombre:"patata",cantidad:1,unidad:"kg",categoria:"verduras"},
    {nombre:"tomate frito",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"pimentón picante",cantidad:1,unidad:"tsp",categoria:"especias"},
    {nombre:"pimentón dulce",cantidad:1,unidad:"tsp",categoria:"especias"},
    {nombre:"ajo",cantidad:2,unidad:"ud",categoria:"verduras"},
    {nombre:"aceite de oliva",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"mayonesa",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
  ],
  "ensaladilla rusa": [
    {nombre:"patata",cantidad:4,unidad:"ud",categoria:"verduras"},
    {nombre:"zanahoria",cantidad:2,unidad:"ud",categoria:"verduras"},
    {nombre:"guisante",cantidad:200,unidad:"g",categoria:"legumbres"},
    {nombre:"huevo",cantidad:4,unidad:"ud",categoria:"lacteos"},
    {nombre:"atún en lata",cantidad:3,unidad:"ud",categoria:"despensa"},
    {nombre:"mayonesa",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
  ],
  "rabo de toro": [
    {nombre:"rabo de ternera",cantidad:1.5,unidad:"kg",categoria:"carnes"},
    {nombre:"cebolla",cantidad:2,unidad:"ud",categoria:"verduras"},
    {nombre:"zanahoria",cantidad:2,unidad:"ud",categoria:"verduras"},
    {nombre:"tomate",cantidad:2,unidad:"ud",categoria:"verduras"},
    {nombre:"ajo",cantidad:4,unidad:"ud",categoria:"verduras"},
    {nombre:"pimiento rojo",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"laurel",cantidad:2,unidad:"ud",categoria:"especias"},
    {nombre:"pimienta negra",cantidad:1,unidad:"tsp",categoria:"especias"},
    {nombre:"aceite de oliva",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
  ],
  "pasta boloñesa": [
    {nombre:"espagueti",cantidad:400,unidad:"g",categoria:"despensa"},
    {nombre:"carne picada",cantidad:500,unidad:"g",categoria:"carnes"},
    {nombre:"tomate triturado",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"cebolla",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"ajo",cantidad:2,unidad:"ud",categoria:"verduras"},
    {nombre:"zanahoria",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"apio",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"queso parmesano",cantidad:50,unidad:"g",categoria:"lacteos"},
    {nombre:"aceite de oliva",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
    {nombre:"orégano",cantidad:1,unidad:"tsp",categoria:"especias"},
  ],
  "fideuà": [
    {nombre:"fideo",cantidad:400,unidad:"g",categoria:"despensa"},
    {nombre:"gamba",cantidad:1,unidad:"ud",categoria:"marisco"},
    {nombre:"calamar",cantidad:1,unidad:"ud",categoria:"marisco"},
    {nombre:"tomate",cantidad:2,unidad:"ud",categoria:"verduras"},
    {nombre:"ajo",cantidad:3,unidad:"ud",categoria:"verduras"},
    {nombre:"pimentón dulce",cantidad:1,unidad:"tsp",categoria:"especias"},
    {nombre:"azafrán",cantidad:1,unidad:"ud",categoria:"especias"},
    {nombre:"aceite de oliva",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"caldo de pescado",cantidad:1,unidad:"ud",categoria:"despensa"},
  ],
  "pollo al horno": [
    {nombre:"pollo entero",cantidad:1,unidad:"ud",categoria:"carnes"},
    {nombre:"patata",cantidad:4,unidad:"ud",categoria:"verduras"},
    {nombre:"ajo",cantidad:6,unidad:"ud",categoria:"verduras"},
    {nombre:"limón",cantidad:1,unidad:"ud",categoria:"frutas"},
    {nombre:"romero",cantidad:1,unidad:"ud",categoria:"especias"},
    {nombre:"tomillo",cantidad:1,unidad:"ud",categoria:"especias"},
    {nombre:"aceite de oliva",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
    {nombre:"pimienta negra",cantidad:1,unidad:"tsp",categoria:"especias"},
  ],
  "sopa de fideos": [
    {nombre:"fideo",cantidad:200,unidad:"g",categoria:"despensa"},
    {nombre:"caldo de pollo",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"zanahoria",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"cebolla",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"ajo",cantidad:2,unidad:"ud",categoria:"verduras"},
    {nombre:"tomate",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"aceite de oliva",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
    {nombre:"perejil",cantidad:1,unidad:"ud",categoria:"especias"},
  ],
  "macarrones con tomate": [
    {nombre:"macarrón",cantidad:400,unidad:"g",categoria:"despensa"},
    {nombre:"tomate frito",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"cebolla",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"ajo",cantidad:2,unidad:"ud",categoria:"verduras"},
    {nombre:"carne picada",cantidad:250,unidad:"g",categoria:"carnes"},
    {nombre:"queso rallado",cantidad:1,unidad:"ud",categoria:"lacteos"},
    {nombre:"aceite de oliva",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
    {nombre:"orégano",cantidad:1,unidad:"tsp",categoria:"especias"},
  ],
  "revuelto de huevos": [
    {nombre:"huevo",cantidad:4,unidad:"ud",categoria:"lacteos"},
    {nombre:"ajo",cantidad:2,unidad:"ud",categoria:"verduras"},
    {nombre:"champiñón",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"jamón",cantidad:1,unidad:"ud",categoria:"carnes"},
    {nombre:"aceite de oliva",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
    {nombre:"perejil",cantidad:1,unidad:"ud",categoria:"especias"},
  ],
  "arroz con pollo": [
    {nombre:"arroz redondo",cantidad:400,unidad:"g",categoria:"despensa"},
    {nombre:"pollo",cantidad:600,unidad:"g",categoria:"carnes"},
    {nombre:"tomate",cantidad:2,unidad:"ud",categoria:"verduras"},
    {nombre:"pimiento rojo",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"cebolla",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"ajo",cantidad:3,unidad:"ud",categoria:"verduras"},
    {nombre:"pimentón dulce",cantidad:1,unidad:"tsp",categoria:"especias"},
    {nombre:"azafrán",cantidad:1,unidad:"ud",categoria:"especias"},
    {nombre:"aceite de oliva",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"caldo de pollo",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
  ],
  "merluza rebozada": [
    {nombre:"merluza",cantidad:2,unidad:"ud",categoria:"pescados"},
    {nombre:"huevo",cantidad:2,unidad:"ud",categoria:"lacteos"},
    {nombre:"harina",cantidad:100,unidad:"g",categoria:"despensa"},
    {nombre:"limón",cantidad:1,unidad:"ud",categoria:"frutas"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
    {nombre:"aceite de girasol",cantidad:1,unidad:"ud",categoria:"despensa"},
  ],
  "garbanzos con espinacas": [
    {nombre:"garbanzo",cantidad:400,unidad:"g",categoria:"legumbres"},
    {nombre:"espinaca",cantidad:300,unidad:"g",categoria:"verduras"},
    {nombre:"tomate",cantidad:2,unidad:"ud",categoria:"verduras"},
    {nombre:"cebolla",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"ajo",cantidad:3,unidad:"ud",categoria:"verduras"},
    {nombre:"pimentón dulce",cantidad:1,unidad:"tsp",categoria:"especias"},
    {nombre:"comino",cantidad:1,unidad:"tsp",categoria:"especias"},
    {nombre:"aceite de oliva",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
  ],
  "filete empanado": [
    {nombre:"filete de ternera",cantidad:2,unidad:"ud",categoria:"carnes"},
    {nombre:"huevo",cantidad:2,unidad:"ud",categoria:"lacteos"},
    {nombre:"pan rallado",cantidad:150,unidad:"g",categoria:"despensa"},
    {nombre:"harina",cantidad:50,unidad:"g",categoria:"despensa"},
    {nombre:"limón",cantidad:1,unidad:"ud",categoria:"frutas"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
    {nombre:"aceite de girasol",cantidad:1,unidad:"ud",categoria:"despensa"},
  ],
  "puchero": [
    {nombre:"pollo",cantidad:400,unidad:"g",categoria:"carnes"},
    {nombre:"ternera",cantidad:300,unidad:"g",categoria:"carnes"},
    {nombre:"chorizo",cantidad:1,unidad:"ud",categoria:"charcuteria"},
    {nombre:"garbanzo",cantidad:300,unidad:"g",categoria:"legumbres"},
    {nombre:"patata",cantidad:3,unidad:"ud",categoria:"verduras"},
    {nombre:"zanahoria",cantidad:2,unidad:"ud",categoria:"verduras"},
    {nombre:"col",cantidad:0.5,unidad:"ud",categoria:"verduras"},
    {nombre:"nabo",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"fideos",cantidad:100,unidad:"g",categoria:"despensa"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
  ],
  "patatas con costillas": [
    {nombre:"costilla de cerdo",cantidad:600,unidad:"g",categoria:"carnes"},
    {nombre:"patata",cantidad:4,unidad:"ud",categoria:"verduras"},
    {nombre:"cebolla",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"pimiento verde",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"tomate",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"ajo",cantidad:3,unidad:"ud",categoria:"verduras"},
    {nombre:"pimentón dulce",cantidad:1,unidad:"tsp",categoria:"especias"},
    {nombre:"laurel",cantidad:2,unidad:"ud",categoria:"especias"},
    {nombre:"aceite de oliva",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
  ],
  "crema de calabacín": [
    {nombre:"calabacín",cantidad:3,unidad:"ud",categoria:"verduras"},
    {nombre:"cebolla",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"patata",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"ajo",cantidad:2,unidad:"ud",categoria:"verduras"},
    {nombre:"nata para cocinar",cantidad:1,unidad:"ud",categoria:"lacteos"},
    {nombre:"caldo de verduras",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"aceite de oliva",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
  ],
  "berberechos al vapor": [
    {nombre:"berberecho",cantidad:2,unidad:"ud",categoria:"marisco"},
    {nombre:"ajo",cantidad:3,unidad:"ud",categoria:"verduras"},
    {nombre:"limón",cantidad:1,unidad:"ud",categoria:"frutas"},
    {nombre:"perejil",cantidad:1,unidad:"ud",categoria:"especias"},
    {nombre:"aceite de oliva",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
  ],
  "arroz tres delicias": [
    {nombre:"arroz largo",cantidad:400,unidad:"g",categoria:"despensa"},
    {nombre:"huevo",cantidad:3,unidad:"ud",categoria:"lacteos"},
    {nombre:"guisante",cantidad:150,unidad:"g",categoria:"legumbres"},
    {nombre:"zanahoria",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"jamón cocido",cantidad:1,unidad:"ud",categoria:"charcuteria"},
    {nombre:"salsa de soja",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"aceite de girasol",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
  ],
  "judías verdes con jamón": [
    {nombre:"judía verde",cantidad:500,unidad:"g",categoria:"verduras"},
    {nombre:"jamón serrano",cantidad:1,unidad:"ud",categoria:"charcuteria"},
    {nombre:"ajo",cantidad:3,unidad:"ud",categoria:"verduras"},
    {nombre:"tomate",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"aceite de oliva",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
  ],
  "salmón a la plancha": [
    {nombre:"salmón",cantidad:2,unidad:"ud",categoria:"pescados"},
    {nombre:"limón",cantidad:1,unidad:"ud",categoria:"frutas"},
    {nombre:"ajo",cantidad:2,unidad:"ud",categoria:"verduras"},
    {nombre:"perejil",cantidad:1,unidad:"ud",categoria:"especias"},
    {nombre:"aceite de oliva",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
    {nombre:"pimienta negra",cantidad:1,unidad:"tsp",categoria:"especias"},
  ],
  "tortilla de espinacas": [
    {nombre:"huevo",cantidad:4,unidad:"ud",categoria:"lacteos"},
    {nombre:"espinaca",cantidad:200,unidad:"g",categoria:"verduras"},
    {nombre:"cebolla",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"ajo",cantidad:2,unidad:"ud",categoria:"verduras"},
    {nombre:"aceite de oliva",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
  ],
  "pollo en salsa": [
    {nombre:"pechuga de pollo",cantidad:2,unidad:"ud",categoria:"carnes"},
    {nombre:"cebolla",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"ajo",cantidad:3,unidad:"ud",categoria:"verduras"},
    {nombre:"tomate frito",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"pimiento rojo",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"aceite de oliva",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"laurel",cantidad:2,unidad:"ud",categoria:"especias"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
  ],
  "espaguetis a la marinera": [
    {nombre:"espagueti",cantidad:400,unidad:"g",categoria:"despensa"},
    {nombre:"mejillón",cantidad:2,unidad:"ud",categoria:"marisco"},
    {nombre:"gamba",cantidad:2,unidad:"ud",categoria:"marisco"},
    {nombre:"calamar",cantidad:1,unidad:"ud",categoria:"marisco"},
    {nombre:"tomate triturado",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"ajo",cantidad:3,unidad:"ud",categoria:"verduras"},
    {nombre:"perejil",cantidad:1,unidad:"ud",categoria:"especias"},
    {nombre:"aceite de oliva",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
  ],
  "lomo a la plancha": [
    {nombre:"lomo de cerdo",cantidad:2,unidad:"ud",categoria:"carnes"},
    {nombre:"ajo",cantidad:2,unidad:"ud",categoria:"verduras"},
    {nombre:"limón",cantidad:1,unidad:"ud",categoria:"frutas"},
    {nombre:"aceite de oliva",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
    {nombre:"pimienta negra",cantidad:1,unidad:"tsp",categoria:"especias"},
  ],
  "huevos fritos con patatas": [
    {nombre:"huevo",cantidad:4,unidad:"ud",categoria:"lacteos"},
    {nombre:"patata",cantidad:4,unidad:"ud",categoria:"verduras"},
    {nombre:"aceite de oliva",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
  ],
  "ensalada mixta": [
    {nombre:"lechuga",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"tomate",cantidad:2,unidad:"ud",categoria:"verduras"},
    {nombre:"pepino",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"cebolla",cantidad:0.5,unidad:"ud",categoria:"verduras"},
    {nombre:"aceituna",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"atún en lata",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"huevo",cantidad:2,unidad:"ud",categoria:"lacteos"},
    {nombre:"aceite de oliva virgen extra",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"vinagre",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
  ],
  "estofado de ternera": [
    {nombre:"ternera",cantidad:600,unidad:"g",categoria:"carnes"},
    {nombre:"patata",cantidad:3,unidad:"ud",categoria:"verduras"},
    {nombre:"zanahoria",cantidad:2,unidad:"ud",categoria:"verduras"},
    {nombre:"cebolla",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"pimiento verde",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"tomate",cantidad:2,unidad:"ud",categoria:"verduras"},
    {nombre:"ajo",cantidad:3,unidad:"ud",categoria:"verduras"},
    {nombre:"laurel",cantidad:2,unidad:"ud",categoria:"especias"},
    {nombre:"pimienta negra",cantidad:1,unidad:"tsp",categoria:"especias"},
    {nombre:"aceite de oliva",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
  ],
  "dorada al horno": [
    {nombre:"dorada",cantidad:2,unidad:"ud",categoria:"pescados"},
    {nombre:"patata",cantidad:3,unidad:"ud",categoria:"verduras"},
    {nombre:"cebolla",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"tomate",cantidad:2,unidad:"ud",categoria:"verduras"},
    {nombre:"limón",cantidad:1,unidad:"ud",categoria:"frutas"},
    {nombre:"ajo",cantidad:4,unidad:"ud",categoria:"verduras"},
    {nombre:"perejil",cantidad:1,unidad:"ud",categoria:"especias"},
    {nombre:"aceite de oliva",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
    {nombre:"pimienta negra",cantidad:1,unidad:"tsp",categoria:"especias"},
  ],
  "potaje de vigilia": [
    {nombre:"garbanzo",cantidad:400,unidad:"g",categoria:"legumbres"},
    {nombre:"bacalao desalado",cantidad:2,unidad:"ud",categoria:"pescados"},
    {nombre:"espinaca",cantidad:300,unidad:"g",categoria:"verduras"},
    {nombre:"tomate",cantidad:2,unidad:"ud",categoria:"verduras"},
    {nombre:"cebolla",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"ajo",cantidad:4,unidad:"ud",categoria:"verduras"},
    {nombre:"pimentón dulce",cantidad:1,unidad:"tsp",categoria:"especias"},
    {nombre:"comino",cantidad:1,unidad:"tsp",categoria:"especias"},
    {nombre:"aceite de oliva",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
  ],
  "pasta con verduras": [
    {nombre:"penne",cantidad:400,unidad:"g",categoria:"despensa"},
    {nombre:"calabacín",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"pimiento rojo",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"berenjena",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"cebolla",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"ajo",cantidad:2,unidad:"ud",categoria:"verduras"},
    {nombre:"tomate triturado",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"queso parmesano",cantidad:1,unidad:"ud",categoria:"lacteos"},
    {nombre:"aceite de oliva",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
    {nombre:"orégano",cantidad:1,unidad:"tsp",categoria:"especias"},
  ],
  "chuletas a la plancha": [
    {nombre:"chuleta de cordero",cantidad:4,unidad:"ud",categoria:"carnes"},
    {nombre:"ajo",cantidad:3,unidad:"ud",categoria:"verduras"},
    {nombre:"limón",cantidad:1,unidad:"ud",categoria:"frutas"},
    {nombre:"romero",cantidad:1,unidad:"ud",categoria:"especias"},
    {nombre:"aceite de oliva",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
  ],
  "crema de puerros": [
    {nombre:"puerro",cantidad:3,unidad:"ud",categoria:"verduras"},
    {nombre:"patata",cantidad:2,unidad:"ud",categoria:"verduras"},
    {nombre:"cebolla",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"nata para cocinar",cantidad:1,unidad:"ud",categoria:"lacteos"},
    {nombre:"caldo de verduras",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"mantequilla",cantidad:1,unidad:"ud",categoria:"lacteos"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
  ],
  "bocadillo de tortilla": [
    {nombre:"pan",cantidad:1,unidad:"ud",categoria:"panaderia"},
    {nombre:"huevo",cantidad:3,unidad:"ud",categoria:"lacteos"},
    {nombre:"patata",cantidad:2,unidad:"ud",categoria:"verduras"},
    {nombre:"cebolla",cantidad:0.5,unidad:"ud",categoria:"verduras"},
    {nombre:"aceite de oliva",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
  ],
  "pollo a la cerveza": [
    {nombre:"pollo",cantidad:600,unidad:"g",categoria:"carnes"},
    {nombre:"cerveza",cantidad:1,unidad:"ud",categoria:"bebidas"},
    {nombre:"cebolla",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"ajo",cantidad:4,unidad:"ud",categoria:"verduras"},
    {nombre:"zanahoria",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"laurel",cantidad:2,unidad:"ud",categoria:"especias"},
    {nombre:"tomillo",cantidad:1,unidad:"tsp",categoria:"especias"},
    {nombre:"aceite de oliva",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
  ],
  "canelones": [
    {nombre:"pasta",cantidad:16,unidad:"ud",categoria:"despensa"},
    {nombre:"carne picada",cantidad:400,unidad:"g",categoria:"carnes"},
    {nombre:"cebolla",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"ajo",cantidad:2,unidad:"ud",categoria:"verduras"},
    {nombre:"tomate frito",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"leche",cantidad:0.5,unidad:"L",categoria:"lacteos"},
    {nombre:"harina",cantidad:50,unidad:"g",categoria:"despensa"},
    {nombre:"mantequilla",cantidad:50,unidad:"g",categoria:"lacteos"},
    {nombre:"queso rallado",cantidad:1,unidad:"ud",categoria:"lacteos"},
    {nombre:"nuez moscada",cantidad:1,unidad:"tsp",categoria:"especias"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
  ],
  "marmitako": [
    {nombre:"bonito",cantidad:2,unidad:"ud",categoria:"pescados"},
    {nombre:"patata",cantidad:4,unidad:"ud",categoria:"verduras"},
    {nombre:"pimiento verde",cantidad:2,unidad:"ud",categoria:"verduras"},
    {nombre:"pimiento rojo",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"cebolla",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"tomate",cantidad:2,unidad:"ud",categoria:"verduras"},
    {nombre:"ajo",cantidad:3,unidad:"ud",categoria:"verduras"},
    {nombre:"pimentón de la vera",cantidad:1,unidad:"tsp",categoria:"especias"},
    {nombre:"aceite de oliva",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
  ],
  "zarangollo": [
    {nombre:"calabacín",cantidad:3,unidad:"ud",categoria:"verduras"},
    {nombre:"cebolla",cantidad:2,unidad:"ud",categoria:"verduras"},
    {nombre:"huevo",cantidad:3,unidad:"ud",categoria:"lacteos"},
    {nombre:"aceite de oliva",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
  ],
  "bacalao con tomate": [
    {nombre:"bacalao desalado",cantidad:2,unidad:"ud",categoria:"pescados"},
    {nombre:"tomate",cantidad:4,unidad:"ud",categoria:"verduras"},
    {nombre:"cebolla",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"pimiento verde",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"ajo",cantidad:3,unidad:"ud",categoria:"verduras"},
    {nombre:"pimentón dulce",cantidad:1,unidad:"tsp",categoria:"especias"},
    {nombre:"aceite de oliva",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
  ],
  "olla podrida": [
    {nombre:"alubia roja",cantidad:400,unidad:"g",categoria:"legumbres"},
    {nombre:"chorizo",cantidad:1,unidad:"ud",categoria:"charcuteria"},
    {nombre:"morcilla",cantidad:1,unidad:"ud",categoria:"charcuteria"},
    {nombre:"panceta",cantidad:150,unidad:"g",categoria:"carnes"},
    {nombre:"cebolla",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"ajo",cantidad:3,unidad:"ud",categoria:"verduras"},
    {nombre:"pimentón dulce",cantidad:1,unidad:"tsp",categoria:"especias"},
    {nombre:"laurel",cantidad:2,unidad:"ud",categoria:"especias"},
    {nombre:"aceite de oliva",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
  ],
  "tortilla francesa": [
    {nombre:"huevo",cantidad:3,unidad:"ud",categoria:"lacteos"},
    {nombre:"mantequilla",cantidad:1,unidad:"ud",categoria:"lacteos"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
  ],
  "gambas al ajillo": [
    {nombre:"gamba",cantidad:2,unidad:"ud",categoria:"marisco"},
    {nombre:"ajo",cantidad:6,unidad:"ud",categoria:"verduras"},
    {nombre:"guindilla",cantidad:2,unidad:"ud",categoria:"especias"},
    {nombre:"aceite de oliva virgen extra",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
    {nombre:"perejil",cantidad:1,unidad:"ud",categoria:"especias"},
  ],
  "caldo gallego": [
    {nombre:"alubia blanca",cantidad:300,unidad:"g",categoria:"legumbres"},
    {nombre:"grelo",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"patata",cantidad:3,unidad:"ud",categoria:"verduras"},
    {nombre:"chorizo",cantidad:1,unidad:"ud",categoria:"charcuteria"},
    {nombre:"panceta",cantidad:150,unidad:"g",categoria:"carnes"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
  ],
  "chipirones en su tinta": [
    {nombre:"chipirón",cantidad:4,unidad:"ud",categoria:"marisco"},
    {nombre:"cebolla",cantidad:2,unidad:"ud",categoria:"verduras"},
    {nombre:"ajo",cantidad:3,unidad:"ud",categoria:"verduras"},
    {nombre:"tomate triturado",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"tinta de calamar",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"vino blanco",cantidad:1,unidad:"ud",categoria:"bebidas"},
    {nombre:"perejil",cantidad:1,unidad:"ud",categoria:"especias"},
    {nombre:"aceite de oliva",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
    {nombre:"arroz redondo",cantidad:300,unidad:"g",categoria:"despensa"},
  ],
  "pollo con champiñones": [
    {nombre:"pechuga de pollo",cantidad:2,unidad:"ud",categoria:"carnes"},
    {nombre:"champiñón",cantidad:2,unidad:"ud",categoria:"verduras"},
    {nombre:"cebolla",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"ajo",cantidad:2,unidad:"ud",categoria:"verduras"},
    {nombre:"nata para cocinar",cantidad:1,unidad:"ud",categoria:"lacteos"},
    {nombre:"vino blanco",cantidad:1,unidad:"ud",categoria:"bebidas"},
    {nombre:"aceite de oliva",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
    {nombre:"pimienta negra",cantidad:1,unidad:"tsp",categoria:"especias"},
  ],
  "paella de verduras": [
    {nombre:"arroz bomba",cantidad:300,unidad:"g",categoria:"despensa"},
    {nombre:"alcachofa",cantidad:2,unidad:"ud",categoria:"verduras"},
    {nombre:"judía verde",cantidad:200,unidad:"g",categoria:"verduras"},
    {nombre:"pimiento rojo",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"tomate",cantidad:2,unidad:"ud",categoria:"verduras"},
    {nombre:"ajo",cantidad:3,unidad:"ud",categoria:"verduras"},
    {nombre:"pimentón dulce",cantidad:1,unidad:"tsp",categoria:"especias"},
    {nombre:"azafrán",cantidad:1,unidad:"ud",categoria:"especias"},
    {nombre:"aceite de oliva",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"caldo de verduras",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
  ],
  "sopa castellana": [
    {nombre:"pan",cantidad:4,unidad:"ud",categoria:"panaderia"},
    {nombre:"ajo",cantidad:6,unidad:"ud",categoria:"verduras"},
    {nombre:"jamón serrano",cantidad:1,unidad:"ud",categoria:"charcuteria"},
    {nombre:"huevo",cantidad:2,unidad:"ud",categoria:"lacteos"},
    {nombre:"pimentón dulce",cantidad:1,unidad:"tsp",categoria:"especias"},
    {nombre:"aceite de oliva",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"caldo de pollo",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
  ],
  "berenjenas rellenas": [
    {nombre:"berenjena",cantidad:2,unidad:"ud",categoria:"verduras"},
    {nombre:"carne picada",cantidad:300,unidad:"g",categoria:"carnes"},
    {nombre:"cebolla",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"tomate frito",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"queso rallado",cantidad:1,unidad:"ud",categoria:"lacteos"},
    {nombre:"ajo",cantidad:2,unidad:"ud",categoria:"verduras"},
    {nombre:"aceite de oliva",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
    {nombre:"orégano",cantidad:1,unidad:"tsp",categoria:"especias"},
  ],
  "sepia con patatas": [
    {nombre:"sepia",cantidad:2,unidad:"ud",categoria:"marisco"},
    {nombre:"patata",cantidad:4,unidad:"ud",categoria:"verduras"},
    {nombre:"cebolla",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"tomate",cantidad:2,unidad:"ud",categoria:"verduras"},
    {nombre:"ajo",cantidad:3,unidad:"ud",categoria:"verduras"},
    {nombre:"pimentón dulce",cantidad:1,unidad:"tsp",categoria:"especias"},
    {nombre:"perejil",cantidad:1,unidad:"ud",categoria:"especias"},
    {nombre:"aceite de oliva",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
  ],
  "crema de guisantes": [
    {nombre:"guisante",cantidad:400,unidad:"g",categoria:"legumbres"},
    {nombre:"cebolla",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"patata",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"ajo",cantidad:2,unidad:"ud",categoria:"verduras"},
    {nombre:"jamón serrano",cantidad:1,unidad:"ud",categoria:"charcuteria"},
    {nombre:"nata para cocinar",cantidad:1,unidad:"ud",categoria:"lacteos"},
    {nombre:"caldo de verduras",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"aceite de oliva",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
    {nombre:"menta",cantidad:1,unidad:"tsp",categoria:"especias"},
  ],
  "ternera con pimientos": [
    {nombre:"filete de ternera",cantidad:2,unidad:"ud",categoria:"carnes"},
    {nombre:"pimiento rojo",cantidad:2,unidad:"ud",categoria:"verduras"},
    {nombre:"pimiento verde",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"cebolla",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"ajo",cantidad:2,unidad:"ud",categoria:"verduras"},
    {nombre:"aceite de oliva",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
    {nombre:"pimienta negra",cantidad:1,unidad:"tsp",categoria:"especias"},
  ],
  "alubias blancas con chorizo": [
    {nombre:"alubia blanca",cantidad:400,unidad:"g",categoria:"legumbres"},
    {nombre:"chorizo",cantidad:1,unidad:"ud",categoria:"charcuteria"},
    {nombre:"cebolla",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"zanahoria",cantidad:2,unidad:"ud",categoria:"verduras"},
    {nombre:"ajo",cantidad:3,unidad:"ud",categoria:"verduras"},
    {nombre:"pimentón dulce",cantidad:1,unidad:"tsp",categoria:"especias"},
    {nombre:"laurel",cantidad:2,unidad:"ud",categoria:"especias"},
    {nombre:"aceite de oliva",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
  ],
  "tarta de queso": [
    {nombre:"queso crema",cantidad:3,unidad:"ud",categoria:"lacteos"},
    {nombre:"azúcar",cantidad:200,unidad:"g",categoria:"despensa"},
    {nombre:"huevo",cantidad:3,unidad:"ud",categoria:"lacteos"},
    {nombre:"nata montada",cantidad:1,unidad:"ud",categoria:"lacteos"},
    {nombre:"harina",cantidad:2,unidad:"tbsp",categoria:"despensa"},
    {nombre:"galleta",cantidad:200,unidad:"g",categoria:"panaderia"},
    {nombre:"mantequilla",cantidad:80,unidad:"g",categoria:"lacteos"},
  ],
  "pimientos rellenos": [
    {nombre:"pimiento rojo",cantidad:4,unidad:"ud",categoria:"verduras"},
    {nombre:"carne picada",cantidad:300,unidad:"g",categoria:"carnes"},
    {nombre:"arroz redondo",cantidad:150,unidad:"g",categoria:"despensa"},
    {nombre:"cebolla",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"tomate frito",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"ajo",cantidad:2,unidad:"ud",categoria:"verduras"},
    {nombre:"queso rallado",cantidad:1,unidad:"ud",categoria:"lacteos"},
    {nombre:"aceite de oliva",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
    {nombre:"orégano",cantidad:1,unidad:"tsp",categoria:"especias"},
  ],
  "soldaditos de pavía": [
    {nombre:"bacalao desalado",cantidad:2,unidad:"ud",categoria:"pescados"},
    {nombre:"huevo",cantidad:2,unidad:"ud",categoria:"lacteos"},
    {nombre:"harina",cantidad:150,unidad:"g",categoria:"despensa"},
    {nombre:"cerveza",cantidad:1,unidad:"ud",categoria:"bebidas"},
    {nombre:"pimiento rojo",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"aceite de girasol",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
  ],
  "judiones con liebre": [
    {nombre:"alubia blanca",cantidad:400,unidad:"g",categoria:"legumbres"},
    {nombre:"conejo",cantidad:1,unidad:"ud",categoria:"carnes"},
    {nombre:"chorizo",cantidad:1,unidad:"ud",categoria:"charcuteria"},
    {nombre:"cebolla",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"ajo",cantidad:3,unidad:"ud",categoria:"verduras"},
    {nombre:"pimiento verde",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"tomate",cantidad:2,unidad:"ud",categoria:"verduras"},
    {nombre:"pimentón dulce",cantidad:1,unidad:"tsp",categoria:"especias"},
    {nombre:"laurel",cantidad:2,unidad:"ud",categoria:"especias"},
    {nombre:"aceite de oliva",cantidad:1,unidad:"ud",categoria:"despensa"},
  ],
  "risotto de setas": [
    {nombre:"arroz redondo",cantidad:350,unidad:"g",categoria:"despensa"},
    {nombre:"seta",cantidad:300,unidad:"g",categoria:"verduras"},
    {nombre:"cebolla",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"ajo",cantidad:2,unidad:"ud",categoria:"verduras"},
    {nombre:"queso parmesano",cantidad:1,unidad:"ud",categoria:"lacteos"},
    {nombre:"mantequilla",cantidad:50,unidad:"g",categoria:"lacteos"},
    {nombre:"vino blanco",cantidad:1,unidad:"ud",categoria:"bebidas"},
    {nombre:"caldo de verduras",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"aceite de oliva",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
  ],
  "arroz a banda": [
    {nombre:"arroz bomba",cantidad:350,unidad:"g",categoria:"despensa"},
    {nombre:"gamba",cantidad:2,unidad:"ud",categoria:"marisco"},
    {nombre:"calamar",cantidad:1,unidad:"ud",categoria:"marisco"},
    {nombre:"tomate",cantidad:2,unidad:"ud",categoria:"verduras"},
    {nombre:"ajo",cantidad:4,unidad:"ud",categoria:"verduras"},
    {nombre:"ñora",cantidad:2,unidad:"ud",categoria:"especias"},
    {nombre:"pimentón dulce",cantidad:1,unidad:"tsp",categoria:"especias"},
    {nombre:"azafrán",cantidad:1,unidad:"ud",categoria:"especias"},
    {nombre:"aceite de oliva",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
  ],
  "pollo a la mostaza": [
    {nombre:"pechuga de pollo",cantidad:2,unidad:"ud",categoria:"carnes"},
    {nombre:"mostaza",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"nata para cocinar",cantidad:1,unidad:"ud",categoria:"lacteos"},
    {nombre:"cebolla",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"ajo",cantidad:2,unidad:"ud",categoria:"verduras"},
    {nombre:"vino blanco",cantidad:1,unidad:"ud",categoria:"bebidas"},
    {nombre:"aceite de oliva",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
    {nombre:"pimienta negra",cantidad:1,unidad:"tsp",categoria:"especias"},
  ],
  "espinacas con garbanzos": [
    {nombre:"espinaca",cantidad:400,unidad:"g",categoria:"verduras"},
    {nombre:"garbanzo",cantidad:400,unidad:"g",categoria:"legumbres"},
    {nombre:"pan",cantidad:2,unidad:"ud",categoria:"panaderia"},
    {nombre:"ajo",cantidad:4,unidad:"ud",categoria:"verduras"},
    {nombre:"tomate",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"comino",cantidad:1,unidad:"tsp",categoria:"especias"},
    {nombre:"pimentón dulce",cantidad:1,unidad:"tsp",categoria:"especias"},
    {nombre:"vinagre de vino",cantidad:1,unidad:"tbsp",categoria:"despensa"},
    {nombre:"aceite de oliva",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
  ],
  "carillada al vino": [
    {nombre:"carrillada",cantidad:4,unidad:"ud",categoria:"carnes"},
    {nombre:"vino tinto",cantidad:1,unidad:"ud",categoria:"bebidas"},
    {nombre:"cebolla",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"zanahoria",cantidad:2,unidad:"ud",categoria:"verduras"},
    {nombre:"puerro",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"ajo",cantidad:4,unidad:"ud",categoria:"verduras"},
    {nombre:"tomillo",cantidad:1,unidad:"tsp",categoria:"especias"},
    {nombre:"laurel",cantidad:2,unidad:"ud",categoria:"especias"},
    {nombre:"aceite de oliva",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
  ],
  "tortitas americanas": [
    {nombre:"harina",cantidad:200,unidad:"g",categoria:"despensa"},
    {nombre:"leche",cantidad:250,unidad:"ml",categoria:"lacteos"},
    {nombre:"huevo",cantidad:2,unidad:"ud",categoria:"lacteos"},
    {nombre:"azúcar",cantidad:2,unidad:"tbsp",categoria:"despensa"},
    {nombre:"levadura química",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"mantequilla",cantidad:30,unidad:"g",categoria:"lacteos"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
  ],
  "verduras al horno": [
    {nombre:"calabacín",cantidad:2,unidad:"ud",categoria:"verduras"},
    {nombre:"berenjena",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"pimiento rojo",cantidad:2,unidad:"ud",categoria:"verduras"},
    {nombre:"pimiento verde",cantidad:1,unidad:"ud",categoria:"verduras"},
    {nombre:"cebolla",cantidad:2,unidad:"ud",categoria:"verduras"},
    {nombre:"tomate",cantidad:2,unidad:"ud",categoria:"verduras"},
    {nombre:"ajo",cantidad:4,unidad:"ud",categoria:"verduras"},
    {nombre:"aceite de oliva",cantidad:1,unidad:"ud",categoria:"despensa"},
    {nombre:"sal",cantidad:1,unidad:"tsp",categoria:"especias"},
    {nombre:"tomillo",cantidad:1,unidad:"tsp",categoria:"especias"},
  ],
};

// ── Componente selector de receta ────────────────────────────
function SelectorReceta({T,recetasBase,recetasMemoria,onSelect}){
  const [busq,setBusq]=useState("");
  const [personas,setPersonas]=useState(2);
  const [platoElegido,setPlatoElegido]=useState(null);
  const todos={...recetasBase,...recetasMemoria};
  const claves=Object.keys(todos).sort();
  const filtrados=busq?claves.filter(k=>k.includes(busq.toLowerCase())):claves;
  return(
    <div>
      <div style={{fontSize:13,color:T.textSub,marginBottom:16,lineHeight:1.5}}>Elige un plato, ajusta el número de personas y te genero la receta completa paso a paso. 👇</div>

      {/* Número de personas */}
      <div style={{background:T.card,borderRadius:14,padding:"14px 16px",marginBottom:14,border:`1px solid ${T.border}`,display:"flex",alignItems:"center",gap:12}}>
        <span style={{fontSize:20}}>👥</span>
        <span style={{flex:1,fontSize:14,fontWeight:600,color:T.text}}>Número de personas</span>
        <div style={{display:"flex",alignItems:"center",gap:8}}>
          <button onClick={()=>setPersonas(p=>Math.max(1,p-1))} style={{width:30,height:30,borderRadius:9,border:`1px solid ${T.border}`,background:T.bg,color:T.textMid,fontSize:18,fontWeight:700,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"inherit"}}>−</button>
          <span style={{fontSize:18,fontWeight:800,color:T.text,minWidth:28,textAlign:"center"}}>{personas}</span>
          <button onClick={()=>setPersonas(p=>Math.min(20,p+1))} style={{width:30,height:30,borderRadius:9,border:`1px solid ${T.border}`,background:T.bg,color:T.textMid,fontSize:18,fontWeight:700,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"inherit"}}>+</button>
        </div>
      </div>

      {/* Buscador */}
      <input
        value={busq} onChange={e=>setBusq(e.target.value)}
        placeholder="Buscar plato..."
        style={{width:"100%",border:`1.5px solid ${T.border}`,borderRadius:13,padding:"11px 14px",fontSize:13,fontFamily:"inherit",background:T.inputBg,color:T.text,outline:"none",marginBottom:12,boxSizing:"border-box"}}
      />

      {/* Lista de platos */}
      <div style={{display:"flex",flexDirection:"column",gap:6}}>
        {filtrados.map(nombre=>{
          const ing=todos[nombre];
          const esPersonalizado=!!recetasMemoria[nombre]&&!recetasBase[nombre];
          const elegido=platoElegido===nombre;
          return(
            <div key={nombre} onClick={()=>setPlatoElegido(elegido?null:nombre)} style={{background:elegido?T.accent+"18":T.card,border:`1.5px solid ${elegido?T.accent:T.border}`,borderRadius:14,padding:"12px 14px",cursor:"pointer",display:"flex",alignItems:"center",gap:10,transition:"all 0.15s"}}>
              <span style={{fontSize:20}}>🍽️</span>
              <div style={{flex:1}}>
                <div style={{display:"flex",alignItems:"center",gap:6}}>
                  <span style={{fontSize:14,fontWeight:700,color:T.text,textTransform:"capitalize"}}>{nombre}</span>
                  {esPersonalizado&&<span style={{fontSize:9,background:T.accent+"22",color:T.accent,borderRadius:5,padding:"2px 5px",fontWeight:700}}>MÍO</span>}
                </div>
                <span style={{fontSize:11,color:T.textSub}}>{(ing||[]).length} ingredientes</span>
              </div>
              {elegido&&<span style={{fontSize:16,color:T.accent}}>✓</span>}
            </div>
          );
        })}
      </div>

      {/* Botón generar */}
      {platoElegido&&(
        <button onClick={()=>onSelect(platoElegido,personas)} style={{
          position:"sticky",bottom:16,width:"100%",marginTop:16,padding:"14px",
          borderRadius:15,border:"none",
          background:`linear-gradient(135deg,${T.accent},${T.accentDark})`,
          color:"#fff",fontSize:15,fontWeight:800,cursor:"pointer",fontFamily:"inherit",
          boxShadow:`0 4px 20px ${T.accentShadow}`,display:"flex",alignItems:"center",justifyContent:"center",gap:8,
        }}>
          👨‍🍳 Generar receta para {personas} personas
        </button>
      )}
    </div>
  );
}

// ── Componente para buscar/añadir plato en gestor ─────────────
function AddPlatoRow({T,onBuscar}){
  const [val,setVal]=useState("");
  const [loading,setLoading]=useState(false);
  const buscar=async()=>{
    if(!val.trim())return;
    setLoading(true);
    await onBuscar(val.trim());
    setLoading(false);
    setVal("");
  };
  return(
    <div style={{display:"flex",gap:8,alignItems:"center",marginBottom:12}}>
      <input
        value={val} onChange={e=>setVal(e.target.value)}
        onKeyDown={e=>e.key==="Enter"&&buscar()}
        placeholder="Nombre del plato (ej: paella, migas...)"
        style={{flex:1,border:`1.5px solid ${T.border}`,borderRadius:13,padding:"11px 14px",fontSize:13,fontFamily:"inherit",background:T.inputBg,color:T.text,outline:"none",transition:"border 0.18s"}}
        onFocus={e=>e.target.style.border=`1.5px solid ${T.accent}`}
        onBlur={e=>e.target.style.border=`1.5px solid ${T.border}`}
      />
      <button onClick={buscar} disabled={!val.trim()||loading} style={{padding:"11px 14px",borderRadius:13,border:"none",background:val.trim()?T.accent:"transparent",color:val.trim()?"#fff":T.textSub,fontSize:13,fontWeight:700,cursor:val.trim()?"pointer":"default",fontFamily:"inherit",flexShrink:0,transition:"all 0.15s"}}>
        {loading?"⏳":"🔍 Buscar"}
      </button>
    </div>
  );
}

// ── Componente para añadir ingrediente en el modal ───────────
function AddIngredientRow({T,onAdd,catRef,normalizarFn,getEmojiF}){
  const [val,setVal]=useState("");
  const add=()=>{
    const trimmed=val.trim();
    if(!trimmed)return;
    const norm=normalizarFn(trimmed);
    const singular=norm?norm.singular:trimmed.charAt(0).toUpperCase()+trimmed.slice(1).toLowerCase();
    const plural=norm?norm.plural:trimmed+"s";
    const categoria=norm?norm.categoria:"otros";
    onAdd({nombre:singular,singular,plural,cantidad:1,unidad:"ud",categoria});
    setVal("");
  };
  return(
    <div style={{display:"flex",gap:8,alignItems:"center",padding:"10px 0",marginTop:4}}>
      <span style={{fontSize:18}}>➕</span>
      <input
        value={val} onChange={e=>setVal(e.target.value)}
        onKeyDown={e=>e.key==="Enter"&&add()}
        placeholder="Añadir ingrediente..."
        style={{flex:1,border:`1.5px solid ${T.border}`,borderRadius:12,padding:"8px 12px",fontSize:13,fontFamily:"inherit",background:T.inputBg,color:T.text,outline:"none"}}
      />
      <button onClick={add} disabled={!val.trim()} style={{padding:"8px 14px",borderRadius:12,border:"none",background:val.trim()?T.accent:"transparent",color:val.trim()?"#fff":T.textSub,fontSize:13,fontWeight:700,cursor:val.trim()?"pointer":"default",fontFamily:"inherit",transition:"all 0.15s"}}>Añadir</button>
    </div>
  );
}


const CATEGORIAS_PLATOS = {
  diario:{label:"Diario",emoji:"🍽️",color:"#22c55e",platos:["tortilla de patatas","tortilla francesa","macarrones con tomate","pasta boloñesa","pasta carbonara","arroz tres delicias","sopa de fideos","merluza rebozada","salmón a la plancha","pollo al ajillo","pollo en salsa","lomo a la plancha","filete empanado","albóndigas","huevos fritos con patatas","ensalada mixta","crema de calabacín","crema de verduras","judías verdes con jamón","patatas bravas","garbanzos con espinacas","lentejas","gazpacho","salmorejo","pisto"]},
  especial:{label:"Especial",emoji:"🎉",color:"#f59e0b",platos:["paella","arroz con pollo","fideuà","risotto de setas","pollo al horno","pollo a la cerveza","rabo de toro","carrillada al vino","estofado de ternera","patatas con costillas","cocido madrileño","croquetas","canelones","pimientos rellenos","dorada al horno","merluza en salsa verde","bacalao al pil pil","pulpo a la gallega","fabada","potaje de vigilia","ensaladilla rusa"]},
  cena:{label:"Cena ligera",emoji:"🌙",color:"#6366f1",platos:["revuelto de huevos","tortilla francesa","ensalada mixta","crema de calabacín","crema de puerros","sopa de fideos","gazpacho","salmorejo","verduras al horno","pisto","gambas al ajillo","salmón a la plancha","pasta con verduras","arroz tres delicias","judías verdes con jamón","tortilla de patatas","huevos fritos con patatas"]}
};


function BibliotecaModal(props){
  var T=props.T;
  var show=props.modalBiblioteca;
  var setShow=props.setModalBiblioteca;
  var platoActivo=props.bibliotecaPlatoActivo;
  var setPlatoActivo=props.setBibliotecaPlatoActivo;
  var busqueda=props.bibliotecaBusqueda;
  var setBusqueda=props.setBibliotecaBusqueda;
  var categoria=props.bibliotecaCategoria;
  var setCategoria=props.setBibliotecaCategoria;
  var recetasPersonalizadas=props.recetasPersonalizadas;
  var setRecetasPersonalizadas=props.setRecetasPersonalizadas;
  var procesarProductos=props.procesarProductos;
  var responder=props.responder;
  var normalizar=props.normalizar;
  var getItemEmoji=props.getItemEmoji;
  var CATEGORIAS=props.CATEGORIAS;
  var RECETAS_BASE=props.RECETAS_BASE;
  var recetasMemoria=props.recetasMemoria;
  var [nuevoIng,setNuevoIng]=useState("");
  if(!show) return null;
  var recBase=Object.fromEntries(Object.entries(RECETAS_BASE).map(function(e){
    var ings=e[1].map(function(i){return {nombre:i.nombre,cantidad:i.cantidad,unidad:i.unidad,categoria:i.categoria,ingBase:i.cantidad};});
    return [e[0],ings];
  }));
  var todosRec=Object.assign({},recBase,recetasMemoria);

  function borrarIng(idx){
    setPlatoActivo(function(prev){
      var newIngs=prev.ingredientes.filter(function(_,i){return i!==idx;});
      return {nombre:prev.nombre,personas:prev.personas,ingredientes:newIngs};
    });
  }
  function cambiarPersonas(delta){
    setPlatoActivo(function(prev){
      var p=Math.min(20,Math.max(1,prev.personas+delta));
      var newIngs=prev.ingredientes.map(function(i){
        return {nombre:i.nombre,cantidad:+((i.ingBase||i.cantidad)*p/2).toFixed(2),unidad:i.unidad,categoria:i.categoria,ingBase:i.ingBase||i.cantidad};
      });
      return {nombre:prev.nombre,personas:p,ingredientes:newIngs};
    });
  }
  function anadirIng(){
    var nom=nuevoIng.trim().toLowerCase();
    if(!nom) return;
    var norm=normalizar(nom);
    var cat2=norm&&norm.categoria?norm.categoria:"otros";
    setPlatoActivo(function(prev){
      var newIngs=prev.ingredientes.concat([{nombre:nom,cantidad:1,unidad:"ud",categoria:cat2,ingBase:1}]);
      return {nombre:prev.nombre,personas:prev.personas,ingredientes:newIngs};
    });
    setNuevoIng("");
  }
  function guardar(){
    setRecetasPersonalizadas(function(prev){
      var n=Object.assign({},prev);
      n[platoActivo.nombre]=platoActivo.ingredientes;
      return n;
    });
    setPlatoActivo(null);
    setNuevoIng("");
  }
  function anadirLista(){
    procesarProductos(platoActivo.ingredientes.map(function(ing,idx){
      var norm=normalizar(ing.nombre);
      return {id:Date.now()+idx,singular:norm?norm.singular:ing.nombre,plural:norm?norm.plural:ing.nombre+"s",nombre:ing.nombre,cantidad:ing.cantidad,unidad:ing.unidad,categoria:ing.categoria,corregido:false};
    }));
    setShow(false);
    setPlatoActivo(null);
    setNuevoIng("");
    responder("Ingredientes de "+platoActivo.nombre+" añadidos para "+platoActivo.personas+" personas.");
  }

  if(platoActivo){
    var catE=Object.entries(CATEGORIAS_PLATOS).find(function(e){return e[1].platos.indexOf(platoActivo.nombre)>=0;});
    var aColor=catE?catE[1].color:T.accent;
    return (
      <div style={{position:"absolute",inset:0,zIndex:60,background:T.bg,display:"flex",flexDirection:"column",overflow:"hidden"}}>
        <div style={{background:T.header,borderBottom:"1px solid "+T.border,padding:"44px 16px 14px",flexShrink:0,display:"flex",alignItems:"center",gap:12}}>
          <button onClick={function(){setPlatoActivo(null);setNuevoIng("");}} style={{width:36,height:36,borderRadius:10,border:"1px solid "+T.border,background:T.inputBg,cursor:"pointer",fontSize:18,color:T.textMid,fontFamily:"inherit"}}>←</button>
          <div style={{flex:1}}>
            <div style={{fontSize:16,fontWeight:800,color:T.text,textTransform:"capitalize"}}>{platoActivo.nombre}</div>
            <div style={{fontSize:11,color:T.textSub}}>{platoActivo.ingredientes.length} ingredientes</div>
          </div>
          <button onClick={guardar} style={{padding:"6px 14px",borderRadius:10,border:"none",background:aColor,color:"#fff",fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>Guardar</button>
        </div>
        <div style={{padding:"10px 16px",background:T.card,borderBottom:"1px solid "+T.border,display:"flex",alignItems:"center",gap:12,flexShrink:0}}>
          <span style={{fontSize:13,fontWeight:600,color:T.textMid,flex:1}}>Personas</span>
          <button onClick={function(){cambiarPersonas(-1);}} style={{width:28,height:28,borderRadius:8,border:"1px solid "+T.border,background:T.bg,color:T.text,fontSize:16,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>−</button>
          <span style={{fontSize:18,fontWeight:800,color:aColor,minWidth:24,textAlign:"center"}}>{platoActivo.personas}</span>
          <button onClick={function(){cambiarPersonas(1);}} style={{width:28,height:28,borderRadius:8,border:"1px solid "+T.border,background:T.bg,color:T.text,fontSize:16,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>+</button>
        </div>
        <div style={{flex:1,overflowY:"auto",padding:"12px 16px"}}>
          <div style={{display:"flex",flexWrap:"wrap",gap:10,marginBottom:16}}>
            {platoActivo.ingredientes.map(function(ing,idx){
              var cat3=CATEGORIAS[ing.categoria]||CATEGORIAS.otros;
              var emoji=getItemEmoji(ing.nombre,cat3.emoji);
              return (
                <div key={idx} style={{display:"flex",flexDirection:"column",alignItems:"center",gap:3,padding:"10px 6px 8px",background:T.card,borderRadius:14,border:"1px solid "+T.border,width:72,position:"relative",boxSizing:"border-box"}}>
                  <button onClick={function(){borrarIng(idx);}} style={{position:"absolute",top:3,right:3,width:18,height:18,borderRadius:"50%",border:"none",background:"#ef444430",color:"#ef4444",fontSize:12,fontWeight:900,cursor:"pointer",lineHeight:"18px",textAlign:"center",fontFamily:"inherit",padding:0}}>×</button>
                  <span style={{fontSize:28}}>{emoji}</span>
                  <span style={{fontSize:9,color:T.text,textAlign:"center",fontWeight:600,textTransform:"capitalize",width:"100%",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{ing.nombre}</span>
                  <span style={{fontSize:9,color:aColor,fontWeight:700}}>{ing.cantidad}{ing.unidad!=="ud"?" "+ing.unidad:""}</span>
                </div>
              );
            })}
          </div>
          <div style={{borderTop:"1px solid "+T.border,paddingTop:12}}>
            <div style={{fontSize:12,fontWeight:700,color:T.textSub,marginBottom:8}}>+ Añadir ingrediente</div>
            <div style={{display:"flex",gap:8}}>
              <input value={nuevoIng} onChange={function(e){setNuevoIng(e.target.value);}} onKeyDown={function(e){if(e.key==="Enter")anadirIng();}} placeholder="Ej: tomate, arroz..." style={{flex:1,border:"1.5px solid "+T.border,borderRadius:11,padding:"9px 12px",fontSize:13,fontFamily:"inherit",background:T.card,color:T.text,outline:"none"}} />
              <button onClick={anadirIng} style={{padding:"9px 16px",borderRadius:11,border:"none",background:aColor,color:"#fff",fontSize:16,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>+</button>
            </div>
          </div>
        </div>
        <div style={{padding:"12px 16px 28px",borderTop:"1px solid "+T.border,flexShrink:0}}>
          <button onClick={anadirLista} style={{width:"100%",padding:"13px",borderRadius:13,border:"none",background:"linear-gradient(135deg,"+aColor+","+aColor+"cc)",color:"#fff",fontSize:14,fontWeight:800,cursor:"pointer",fontFamily:"inherit"}}>Añadir todo a la lista</button>
        </div>
      </div>
    );
  }

  var platos;
  if(busqueda){
    var q=busqueda.toLowerCase();
    platos=Object.keys(todosRec).filter(function(n){return n.indexOf(q)>=0;});
  } else {
    var catObj=CATEGORIAS_PLATOS[categoria];
    platos=catObj?catObj.platos.filter(function(p){return todosRec[p];}):Object.keys(todosRec);
  }

  return (
    <div style={{position:"absolute",inset:0,zIndex:60,background:T.bg,display:"flex",flexDirection:"column",overflow:"hidden"}}>
      <div style={{background:T.header,borderBottom:"1px solid "+T.border,padding:"44px 16px 14px",flexShrink:0,display:"flex",alignItems:"center",gap:12}}>
        <button onClick={function(){setShow(false);setBusqueda("");}} style={{width:36,height:36,borderRadius:10,border:"1px solid "+T.border,background:T.inputBg,cursor:"pointer",fontSize:18,color:T.textMid,fontFamily:"inherit"}}>←</button>
        <div style={{flex:1}}>
          <div style={{fontSize:17,fontWeight:800,color:T.text}}>Mis Platos</div>
          <div style={{fontSize:11,color:T.textSub}}>{Object.keys(todosRec).length} recetas</div>
        </div>
      </div>
      <div style={{padding:"10px 16px",flexShrink:0}}>
        <input value={busqueda} onChange={function(e){setBusqueda(e.target.value);}} placeholder="Buscar plato..." style={{width:"100%",border:"1.5px solid "+T.border,borderRadius:12,padding:"9px 14px",fontSize:13,fontFamily:"inherit",background:T.card,color:T.text,outline:"none",boxSizing:"border-box"}} />
      </div>
      {!busqueda&&(
        <div style={{display:"flex",gap:6,padding:"0 16px 10px",flexShrink:0}}>
          {Object.entries(CATEGORIAS_PLATOS).map(function(entry){
            var key=entry[0]; var cat=entry[1];
            return (
              <button key={key} onClick={function(){setCategoria(key);}} style={{flex:1,padding:"7px 4px",borderRadius:11,border:"1.5px solid "+(categoria===key?cat.color:T.border),background:categoria===key?cat.color+"18":"transparent",color:categoria===key?cat.color:T.textSub,fontSize:11,fontWeight:categoria===key?800:500,cursor:"pointer",fontFamily:"inherit"}}>
                {cat.emoji} {cat.label}
              </button>
            );
          })}
        </div>
      )}
      <div style={{flex:1,overflowY:"auto",padding:"0 16px 24px"}}>
        {platos.length===0&&<div style={{textAlign:"center",padding:"40px",color:T.textSub,fontSize:13}}>No hay platos</div>}
        {platos.map(function(nombre){
          var ings=recetasPersonalizadas[nombre]||todosRec[nombre]||[];
          var catE2=Object.entries(CATEGORIAS_PLATOS).find(function(e){return e[1].platos.indexOf(nombre)>=0;});
          var catColor=catE2?catE2[1].color:T.accent;
          var catEmoji=catE2?catE2[1].emoji:"🍽️";
          var previews=ings.slice(0,6);
          return (
            <div key={nombre} onClick={function(){
              var baseIngs=(recetasPersonalizadas[nombre]||todosRec[nombre]||[]).map(function(i){return {nombre:i.nombre,cantidad:i.cantidad,unidad:i.unidad,categoria:i.categoria,ingBase:i.cantidad};});
              setPlatoActivo({nombre:nombre,ingredientes:baseIngs,personas:2});
            }} style={{display:"flex",alignItems:"center",gap:12,padding:"12px 14px",background:T.card,borderRadius:14,border:"1px solid "+T.border,marginBottom:8,marginTop:8,cursor:"pointer"}}>
              <div style={{width:42,height:42,borderRadius:12,background:catColor+"18",display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,flexShrink:0}}>{catEmoji}</div>
              <div style={{flex:1,minWidth:0}}>
                <div style={{fontSize:14,fontWeight:700,color:T.text,textTransform:"capitalize",marginBottom:4}}>{nombre}</div>
                <div style={{display:"flex",gap:3,flexWrap:"wrap"}}>
                  {previews.map(function(ing,i){
                    var c2=CATEGORIAS[ing.categoria]||CATEGORIAS.otros;
                    return <span key={i} style={{fontSize:15}}>{getItemEmoji(ing.nombre,c2.emoji)}</span>;
                  })}
                  {ings.length>6&&<span style={{fontSize:11,color:T.textSub,alignSelf:"center"}}>+{ings.length-6}</span>}
                </div>
              </div>
              <span style={{fontSize:16,color:T.textSub,flexShrink:0}}>›</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}


function App() {

  // PWA: Register service worker and request notification permission
  useEffect(()=>{
    if('serviceWorker' in navigator){
      navigator.serviceWorker.register('/sw.js').then(reg=>{
        console.log('SW registered');
      }).catch(err=>console.log('SW error',err));
    }
  },[]);

  // Request notification permission on first load
  useEffect(()=>{
    if('Notification' in window && Notification.permission==='default'){
      setTimeout(()=>{
        Notification.requestPermission();
      }, 3000);
    }
  },[]);


  const _calDay=new Date().getDate().toString();
  const _calMon=new Date().toLocaleDateString("es-ES",{month:"short"}).toUpperCase();
  const _calIcon=_calDay+"|"+_calMon;
  const _calSub=new Date().toLocaleDateString("es-ES",{month:"long",year:"numeric"});
    const [lista,setLista]=useState(function(){try{var g=JSON.parse(localStorage.getItem("lista-compra")||"[]");return Array.isArray(g)&&g.length>0?g.map(normalizarUnidadItem):[];}catch(e){return [];}});
  const [mensajes,setMensajes]=useState([{rol:"asistente",texto:"¡Hola! 👋 Dime qué te falta para el súper.\n\nEscribe productos o dime un plato y pongo todos los ingredientes:\n• \"leche, pan, huevos\"\n• \"paella\" o \"quiero hacer tortilla\"\n• 📷 Haz una foto al botón +"}]);
  const [input,setInput]=useState("");
  const [vista,setVista]=useState("chat");
  const [revision,setRevision]=useState(null);
  const [guardando,setGuardando]=useState(false);
  const [tema,setTema]=useState("claro");
  const [menuOpen,setMenuOpen]=useState(false);
  const [modalBorrar,setModalBorrar]=useState(false);
  const [modalStats,setModalStats]=useState(false);
  const [draggingId,setDraggingId]=useState(null);
  const [dragOverCat,setDragOverCat]=useState(null);
  const [palabrasMemoria,setPalabrasMemoria]=useState(function(){try{return JSON.parse(localStorage.getItem("compra-palabras-memoria")||"{}") ||{};}catch(e){return {};}}); // {palabra: {singular, categoria}}
  const [catOverrides,setCatOverrides]=useState(function(){try{return JSON.parse(localStorage.getItem("compra-cat-overrides")||"{}");}catch(e){return {};}});
  const [dragPos,setDragPos]=useState({x:0,y:0});
  const [dragLabel,setDragLabel]=useState("");
  const catRefs=useRef({});
  const dragRef=useRef(null);
  const longPressTimerRef=useRef(null);
  const touchStartPosRef=useRef({x:0,y:0});
  const [dragReady,setDragReady]=useState(false); // true after 1s hold
  const chatRef=useRef(null);
  const cameraRef=useRef(null);
  const galleryRef=useRef(null);
  const fileRef=useRef(null);
  const mediaRecRef=useRef(null);
  const recTimerRef=useRef(null);
  const [scanLoading,setScanLoading]=useState(false);
  const [plusOpen,setPlusOpen]=useState(false);
  const [recording,setRecording]=useState(false);
  const [recSeconds,setRecSeconds]=useState(0);
  const [modalPlato,setModalPlato]=useState(null);
  const [modalGestor,setModalGestor]=useState(false);
  const [modalBiblioteca,setModalBiblioteca]=useState(false);
  const [bibliotecaCategoria,setBibliotecaCategoria]=useState("diario");
  const [bibliotecaBusqueda,setBibliotecaBusqueda]=useState("");
  const [bibliotecaPlatoActivo,setBibliotecaPlatoActivo]=useState(null);
  const [recetasPersonalizadas,setRecetasPersonalizadas]=useState(function(){try{return JSON.parse(localStorage.getItem("compra-recetas-personalizadas")||"{}")||{};}catch(e){return {};}});
  const [modalEstadisticas,setModalEstadisticas]=useState(false);
  const [historialGasto,setHistorialGasto]=useState(function(){try{var g=JSON.parse(localStorage.getItem("compra-historial-gasto")||"[]");return Array.isArray(g)?g:[];}catch(e){return [];}}); // historial persistido
  const [vistaEstadistica,setVistaEstadistica]=useState("mes"); // "semana"|"mes"|"año"
  const [periodoEstadistica,setPeriodoEstadistica]=useState(""); // semana o mes seleccionado
  const [barraSeleccionada,setBarraSeleccionada]=useState(null);
  const [modalConfirmarBorrar,setModalConfirmarBorrar]=useState(false);
  const [itemsConfirmados,setItemsConfirmados]=useState([]); // items marcados para estadísticas
  const [favoritos,setFavoritos]=useState({}); // {singular: true}
  const [modalFavoritos,setModalFavoritos]=useState(false);
  const [modalHistorial,setModalHistorial]=useState(false);
  const [menuSemanal,setMenuSemanal]=useState(function(){try{return JSON.parse(localStorage.getItem("compra-menu-semanal")||"{}");}catch(e){return {};}}); // {"Lunes-Comida": "paella", ...}
  const [modalMenuSemanal,setModalMenuSemanal]=useState(false);
  const [historialListas,setHistorialListas]=useState([]); // [{fecha, nombre, items:[]}]
  const [menuSelector,setMenuSelector]=useState(null);
  const [despensa,setDespensa]=useState(function(){try{return JSON.parse(localStorage.getItem("compra-despensa")||"{}")||{};}catch(e){return {};}}); // {singular: cantidad}
  const [modalDespensa,setModalDespensa]=useState(false);
  const [precios,setPrecios]=useState(function(){try{return JSON.parse(localStorage.getItem("compra-precios")||"{}");}catch(e){return {};}}); // {singular: precio}
  const [modalPresupuesto,setModalPresupuesto]=useState(false);
  const [mostrarPrecios,setMostrarPrecios]=useState(true);
  const [etiquetas,setEtiquetas]=useState({}); // {id: "etiqueta"}
  const [etiquetasPersonalizadas,setEtiquetasPersonalizadas]=useState([]); // [{id,nombre,emoji,color}]
  const [modalEtiquetas,setModalEtiquetas]=useState(false);
  const [notasItem,setNotasItem]=useState({});
  const [deteccionAutomatica,setDeteccionAutomatica]=useState(false);
  const [sugerenciasRecurrentes,setSugerenciasRecurrentes]=useState([]); // {id: "nota"}
  const [notaEditando,setNotaEditando]=useState(null);
  const [modalCorreccion,setModalCorreccion]=useState(null); // {original, candidatos, pendientes, yaAnadidos}
  const [modalReceta,setModalReceta]=useState(null); // {nombre, personas, ingredientes, pasos, loading}
  const [gestorCatAbierta,setGestorCatAbierta]=useState(null); // key de categoría expandida
  const [gestorPlatoAbierto,setGestorPlatoAbierto]=useState(null); // nombre de receta
  const [gestorAddInput,setGestorAddInput]=useState("");
  const [gestorMoverItem,setGestorMoverItem]=useState(null); // {type:'lista'|'dict', id?, singular, fromCat}
  const [gestorBusquedaCat,setGestorBusquedaCat]=useState(""); // filtro búsqueda dentro de grupo
  const [gestorConfirmBorrarPlato,setGestorConfirmBorrarPlato]=useState(null);
  const [modalRecordatorios,setModalRecordatorios]=useState(false);
  const [modalEvento,setModalEvento]=useState(false);
  const [modalHogar,setModalHogar]=useState(false);
  const [hogar,setHogar]=useState(function(){try{var h=JSON.parse(localStorage.getItem("compra-hogar")||"null");return h||{personas:2,modo:"normal",ultimaCompra:{},activados:{},diasCustom:{}};}catch(e){return {personas:2,modo:"normal",ultimaCompra:{},activados:{},diasCustom:{}};}});
  const [eventoActivo,setEventoActivo]=useState(null); // {nombre, emoji, descripcion, items:[...], personas:2}
  const [eventoPersonasInput,setEventoPersonasInput]=useState(2);
  const [eventosPersonalizados,setEventosPersonalizados]=useState({}); // {nombre: items[]} memoria de ediciones
  const [recordatorios,setRecordatorios]=useState([]); // [{id,titulo,fecha,hora,completado}]
  const [nuevoRec,setNuevoRec]=useState({titulo:"",fecha:"",hora:""}); // nombre del plato a borrar
  const [platoLoadingNombre,setPlatoLoadingNombre]=useState("");
  const [recetasMemoria,setRecetasMemoria]=useState(function(){try{return JSON.parse(localStorage.getItem("compra-recetas-memoria")||"{}");}catch(e){return {};}});
  const [recetasPasosMemoria,setRecetasPasosMemoria]=useState(function(){try{return JSON.parse(localStorage.getItem("compra-recetas-pasos")||"{}")||{};}catch(e){return {};}});
  const [editandoPaso,setEditandoPaso]=useState(null); // {pasoIdx, campo}
  const T=TEMAS[tema];


  
  
  
  useEffect(()=>{try{localStorage.setItem("compra-despensa",JSON.stringify(despensa));}catch{}}, [despensa]);
  useEffect(()=>{try{const r=JSON.parse(localStorage.getItem("compra-recordatorios")||"[]");setRecordatorios(r);}catch{}}, []);
  useEffect(()=>{try{localStorage.setItem("compra-recordatorios",JSON.stringify(recordatorios));}catch{}}, [recordatorios]);
  useEffect(()=>{try{const ep=JSON.parse(localStorage.getItem("compra-eventos-personalizados")||"{}");setEventosPersonalizados(ep);}catch{}}, []);
  useEffect(()=>{try{localStorage.setItem("compra-eventos-personalizados",JSON.stringify(eventosPersonalizados));}catch{}}, [eventosPersonalizados]);
  useEffect(()=>{try{localStorage.setItem("compra-hogar",JSON.stringify(hogar));}catch{}}, [hogar]);
  
  useEffect(()=>{try{const mp=localStorage.getItem("compra-mostrar-precios");if(mp!==null)setMostrarPrecios(mp==="true");}catch{}}, []);
  useEffect(()=>{try{const da=localStorage.getItem("compra-deteccion-auto");if(da!==null)setDeteccionAutomatica(da==="true");}catch{}}, []);
  useEffect(()=>{try{localStorage.setItem("compra-mostrar-precios",String(mostrarPrecios));}catch{}}, [mostrarPrecios]);
  useEffect(()=>{try{localStorage.setItem("compra-deteccion-auto",String(deteccionAutomatica));}catch{}}, [deteccionAutomatica]);
  useEffect(()=>{try{localStorage.setItem("compra-precios",JSON.stringify(precios));}catch{}}, [precios]);
  useEffect(()=>{try{const ep=JSON.parse(localStorage.getItem("compra-etiquetas-def")||"[]");setEtiquetasPersonalizadas(ep);}catch{}}, []);
  useEffect(()=>{try{localStorage.setItem("compra-etiquetas-def",JSON.stringify(etiquetasPersonalizadas));}catch{}}, [etiquetasPersonalizadas]);
  useEffect(()=>{try{const ei=JSON.parse(localStorage.getItem("compra-etiquetas-items")||"{}");setEtiquetas(ei);}catch{}}, []);
  useEffect(()=>{try{localStorage.setItem("compra-etiquetas-items",JSON.stringify(etiquetas));}catch{}}, [etiquetas]);
  useEffect(()=>{try{localStorage.setItem("compra-menu-semanal",JSON.stringify(menuSemanal));}catch{}}, [menuSemanal]);
  useEffect(()=>{try{const hl=JSON.parse(localStorage.getItem("compra-historial")||"[]");setHistorialListas(hl);}catch{}}, []);
  useEffect(()=>{try{localStorage.setItem("compra-historial",JSON.stringify(historialListas));}catch{}}, [historialListas]);
  useEffect(()=>{try{const rp=JSON.parse(localStorage.getItem("compra-recetas-pasos")||"{}");;setRecetasPasosMemoria(rp);}catch{}}, []);
  useEffect(()=>{try{const t=localStorage.getItem("compra-tema");if(t&&TEMAS[t])setTema(t);}catch{}}, []);
  useEffect(()=>{if(lista.length>0||localStorage.getItem("lista-compra")){try{localStorage.setItem("lista-compra",JSON.stringify(lista));setGuardando(true);const t=setTimeout(()=>setGuardando(false),600);return()=>clearTimeout(t);}catch{}}},[lista]);
  useEffect(()=>{try{localStorage.setItem("compra-tema",tema);}catch{}}, [tema]);
  useEffect(()=>{try{localStorage.setItem("compra-cat-overrides",JSON.stringify(catOverrides));}catch{}}, [catOverrides]);
  useEffect(()=>{try{localStorage.setItem("compra-palabras-memoria",JSON.stringify(palabrasMemoria));}catch{}}, [palabrasMemoria]);
  useEffect(()=>{try{const f=JSON.parse(localStorage.getItem("compra-favoritos")||"{}");setFavoritos(f);}catch{}}, []);
  useEffect(()=>{try{localStorage.setItem("compra-favoritos",JSON.stringify(favoritos));}catch{}}, [favoritos]);
  useEffect(()=>{try{const n=JSON.parse(localStorage.getItem("compra-notas")||"{}");setNotasItem(n);}catch{}}, []);
  useEffect(()=>{try{localStorage.setItem("compra-notas",JSON.stringify(notasItem));}catch{}}, [notasItem]);
  useEffect(()=>{try{localStorage.setItem("compra-recetas-memoria",JSON.stringify(recetasMemoria));}catch{}}, [recetasMemoria]);
  useEffect(()=>{try{localStorage.setItem("compra-recetas-personalizadas",JSON.stringify(recetasPersonalizadas));}catch{}}, [recetasPersonalizadas]);
  useEffect(()=>{if(historialGasto.length>0||localStorage.getItem("compra-historial-gasto")){try{localStorage.setItem("compra-historial-gasto",JSON.stringify(historialGasto));}catch{}}},[historialGasto]);
  useEffect(()=>{try{localStorage.setItem("compra-recetas-pasos",JSON.stringify(recetasPasosMemoria));}catch{}}, [recetasPasosMemoria]);
  useEffect(()=>{if(chatRef.current)chatRef.current.scrollTop=chatRef.current.scrollHeight;}, [mensajes]);

  const responder=(texto,añadidos=0,separados=0,itemsData=[])=>setMensajes(p=>[...p,{rol:"asistente",texto,añadidos,separados,itemsData}]);

  const abrirModoPlato = async (nombrePlato) => {
    const clave = nombrePlato.toLowerCase().trim();
    setPlatoLoadingNombre(clave);
    setMensajes(p=>[...p,{rol:"asistente",texto:`🍽️ Buscando ingredientes para "${nombrePlato}"...`}]);

    // Check memory first
    const ingredientesMemoria = recetasMemoria[clave];
    if(ingredientesMemoria){
      const items = ingredientesMemoria.map((i,idx)=>({...i,id:`plato-${Date.now()}-${idx}`}));
      setPlatoLoadingNombre("");
      setModalPlato({nombre:nombrePlato,ingredientes:items});
      return;
    }

    // Check local database
    // Flexible recipe matching
    const recetaLocal = Object.entries(RECETAS_BASE).find(([k])=>{
      if(clave.includes(k)||k.includes(clave))return true;
      // word overlap
      const words=clave.split(/\s+/);
      const kwords=k.split(/\s+/);
      return words.some(w=>w.length>3&&kwords.some(kw=>kw.includes(w)||w.includes(kw)));
    });
    if(recetaLocal){
      const items = recetaLocal[1].map((i,idx)=>{
        const norm = normalizar(i.nombre);
        return {
          id:`plato-${Date.now()}-${idx}`,
          nombre:i.nombre,
          singular:norm?norm.singular:i.nombre,
          plural:norm?norm.plural:i.nombre+"s",
          cantidad:i.cantidad,
          unidad:i.unidad,
          categoria:i.categoria,
        };
      });
      setPlatoLoadingNombre("");
      setModalPlato({nombre:nombrePlato,ingredientes:items,personas:2,ingBase:items.map(i=>({...i}))});
      return;
    }

    // Ask Claude API
    try {
      const response = await fetch("https://api.anthropic.com/v1/messages",{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({
          model:"claude-sonnet-4-20250514",
          max_tokens:600,
          messages:[{role:"user",content:`Dame los ingredientes necesarios para hacer "${nombrePlato}" para 4 personas. Responde ÚNICAMENTE en formato JSON array, sin texto adicional ni backticks. Cada elemento debe tener: nombre (string, en español singular), cantidad (número), unidad (ud/g/kg/L/ml/tsp/tbsp), categoria (una de: lacteos/carnes/charcuteria/pescados/marisco/verduras/frutas/legumbres/especias/panaderia/despensa/congelados/limpieza/higiene/otros). Ejemplo: [{"nombre":"tomate","cantidad":2,"unidad":"ud","categoria":"verduras"}]`}]
        })
      });
      const data = await response.json();
      const texto = data.content&&data.content.map(i=>i.text||"").join("").trim();
      const clean = texto.replace(/```json|```/g,"").trim();
      const parsed = JSON.parse(clean);
      const items = parsed.map((i,idx)=>{
        const norm = normalizar(i.nombre);
        return {
          id:`plato-${Date.now()}-${idx}`,
          nombre:i.nombre,
          singular:norm?norm.singular:i.nombre,
          plural:norm?norm.plural:i.nombre+"s",
          cantidad:i.cantidad||1,
          unidad:i.unidad||"ud",
          categoria:i.categoria||"otros",
        };
      });
      setPlatoLoadingNombre("");
      setModalPlato({nombre:nombrePlato,ingredientes:items});
    } catch(err){
      setPlatoLoadingNombre("");
      responder(`No pude encontrar los ingredientes para "${nombrePlato}". Prueba con otro nombre.`);
    }
  };

  // ── Modo Receta — usando datos internos ────────────────────
  const abrirModoReceta = (nombrePlato, personas) => {
    const clave = nombrePlato.toLowerCase().trim();
    // Get ingredients
    const base = Object.fromEntries(Object.entries(RECETAS_BASE).map(([k,v])=>[k,v.map(i=>({...i,singular:i.nombre}))]));
    const todosPlatos = {...base, ...recetasMemoria};
    const ingBase = todosPlatos[clave] || [];
    const ingEscalados = ingBase.map(i=>{
      const esMariscoFish=i.categoria==="pescados"||i.categoria==="marisco";
      const cantEscalada=+((i.cantidad * personas / 4)).toFixed(2);
      if(esMariscoFish&&i.unidad!=="ud"){
        const cantUd=i.unidad==="g"?Math.max(1,Math.round(i.cantidad/400)):Math.max(1,Math.round(i.cantidad));
        const cantUdScaled=Math.max(1,Math.round(cantUd*personas/4));
        return {...i,cantidad:cantUdScaled,unidad:"ud"};
      }
      return {...i,cantidad:cantEscalada};
    });
    // Get steps from memory or PASOS_BASE
    const pasosGuardados = recetasPasosMemoria[clave];
    const pasosBase = PASOS_BASE[clave];
    const datosReceta = pasosGuardados || pasosBase || {pasos:[],consejo:""};
    setModalReceta({
      nombre:nombrePlato,
      personas,
      ingredientes:ingEscalados,
      ingBase:ingEscalados.map(i=>({...i})),
      pasos:datosReceta.pasos,
      consejo:datosReceta.consejo||"",
      loading:false,
      selector:false,
      sinReceta:!pasosGuardados&&!pasosBase,
    });
  };

  const confirmarPlato = () => {
    if(!modalPlato) return;
    // Save to memory
    const clave = modalPlato.nombre.toLowerCase().trim();
    setRecetasMemoria(prev=>({
      ...prev,
      [clave]: modalPlato.ingredientes.map(i=>({nombre:i.nombre,singular:i.singular,plural:i.plural,cantidad:i.cantidad,unidad:i.unidad,categoria:i.categoria}))
    }));
    // Add to list
    procesarProductos(modalPlato.ingredientes.map(i=>({...i,corregido:false})));
    setModalPlato(null);
  };

  // ── Touch drag handlers ──────────────────────────────────────
  const handleTouchStart=(e,item)=>{
    const t=e.touches[0];
    touchStartPosRef.current={x:t.clientX,y:t.clientY};
    // Start long-press timer — activate drag after 800ms
    longPressTimerRef.current=setTimeout(()=>{
      dragRef.current=item.id;
      setDraggingId(item.id);
      setDragLabel(item.singular);
      setDragReady(true);
      setDragPos({x:touchStartPosRef.current.x,y:touchStartPosRef.current.y});
      // Vibrate if supported
      if(navigator.vibrate) navigator.vibrate(40);
    },800);
  };
  const handleTouchMove=(e)=>{
    const t=e.touches[0];
    const dx=Math.abs(t.clientX-touchStartPosRef.current.x);
    const dy=Math.abs(t.clientY-touchStartPosRef.current.y);
    // If finger moved >8px before drag activated → cancel long press (allow scroll)
    if(!dragRef.current){
      if(dx>8||dy>8){
        clearTimeout(longPressTimerRef.current);
      }
      return;
    }
    // Drag is active — block scroll, track position
    e.preventDefault();
    setDragPos({x:t.clientX,y:t.clientY});
    let found=null;
    for(const [k,el] of Object.entries(catRefs.current)){
      if(!el)continue;
      const r=el.getBoundingClientRect();
      if(t.clientX>=r.left&&t.clientX<=r.right&&t.clientY>=r.top&&t.clientY<=r.bottom){
        found=k; break;
      }
    }
    setDragOverCat(found);
  };
  const handleTouchEnd=()=>{
    clearTimeout(longPressTimerRef.current);
    if(!dragRef.current){setDragReady(false);return;}
    if(dragOverCat){
      const id=dragRef.current;
      setLista(prev=>{
        const item=prev.find(i=>i.id===id);
        if(item) setCatOverrides(ov=>({...ov,[item.singular.toLowerCase()]:dragOverCat}));
        return prev.map(i=>i.id===id?{...i,categoria:dragOverCat}:i);
      });
    }
    dragRef.current=null;
    setDraggingId(null);
    setDragOverCat(null);
    setDragLabel("");
    setDragReady(false);
  };

  const procesarProductos=(productos)=>{
    const msgs=[],corrs=[];
    let separados=0;
    setLista(prev=>{
      const c=[...prev];
      for(const p of productos){
        if(p.autoSeparado)separados++;
        if(p.corregido)corrs.push(`"${p.original}"→"${p.singular}"`);
        const idx=c.findIndex(e=>e.singular.toLowerCase()===p.singular.toLowerCase());
        if(idx>=0){const n=+(c[idx].cantidad+p.cantidad).toFixed(2);c[idx]={...c[idx],cantidad:n};msgs.push(`${n===1?c[idx].singular:c[idx].plural} (×${n})`);}
        else{
          const overrideCat=catOverrides[p.singular.toLowerCase()];
          let finalP=normalizarUnidadItem(overrideCat?{...p,categoria:overrideCat}:p);
          c.push({...finalP,id:Date.now()+Math.random(),comprado:false});
          msgs.push(finalP.cantidad===1?finalP.singular:finalP.plural);
        }
      }
      const aviso=corrs.length>0?`\n✏️ Corregido: ${corrs.join(", ")}`:"";
      const sepAviso=separados>0?`\n🔍 Separé automáticamente ${separados} producto${separados!==1?"s":""}`:""
      const itemsSnap=c.filter(i=>productos.some(p=>p.singular.toLowerCase()===i.singular.toLowerCase())).map(i=>({id:i.id,singular:i.singular,cantidad:i.cantidad,unidad:i.unidad,categoria:i.categoria}));
      responder(`Añadido: ${msgs.join(", ")} ✅${aviso}${sepAviso}`,productos.length,separados,itemsSnap);
      return c;
    });
  };

  const procesarMensaje=(texto)=>{
    const t=texto.toLowerCase().trim();
    // ── Nota a producto ──────────────────────────────────────
    const notaMatch = t.match(/(?:añade?|pon|escribe?)\s+(?:una?\s+)?nota\s+(?:a|en|al?)\s+(?:el?\s+|la\s+)?(.+?)(?:\s*[:\-]\s*|\s+que\s+|\s+diciendo\s+|\s*$)(.*)/i);
    if(notaMatch){
      const nombreProducto=notaMatch[1].trim();
      const textoNota=notaMatch[2].trim();
      const itemEnLista=lista.find(i=>i.singular.toLowerCase().includes(nombreProducto.toLowerCase())||nombreProducto.toLowerCase().includes(i.singular.toLowerCase()));
      if(itemEnLista){
        if(textoNota){
          setNotasItem(prev=>({...prev,[itemEnLista.id]:textoNota}));
          responder(`📝 Nota añadida a ${itemEnLista.singular}: "${textoNota}"`);
        } else {
          setNotaEditando(itemEnLista.id);
          setVista("lista");
          responder(`📝 Abre la lista para escribir la nota en ${itemEnLista.singular}.`);
        }
        return;
      }
    }
    // ── Detección automática: ¿plato o alimento? ───────────────
    // REGLA: solo activar modo plato si:
    // 1. El texto es exactamente el nombre de una receta (ej: "paella", "lentejas")
    // 2. El texto contiene una keyword explícita + nombre de receta
    // NUNCA activar por coincidencia parcial (pan, dorada, salmón = alimentos)
    {
      const todosPlatos={...Object.fromEntries(Object.entries(RECETAS_BASE).map(([k])=>[k,true])),...Object.fromEntries(Object.keys(recetasMemoria).map(k=>[k,true]))};
      const recetaNombres=Object.keys(todosPlatos);

      // 1. Coincidencia EXACTA
      const tSinArticulo=t.replace(/^(la|el|las|los|un|una)\s+/i,"").trim();
      const matchExacto=recetaNombres.find(r=>r===t||r===tSinArticulo);

      // 2. Keyword explícita de cocina seguida de nombre
      const platoKeywords=["receta de","receta para","ingredientes para","ingredientes de","quiero hacer","necesito hacer","voy a hacer","cómo hago","cómo hacer","cómo se hace","hacer una paella","hacer unas","hacer un"];
      const keywordMatch=platoKeywords.find(kw=>t.startsWith(kw)||t.includes(kw));
      let matchKeyword=null;
      if(keywordMatch){
        const removals=["receta de","receta para","receta del","receta de la","ingredientes para","ingredientes de","quiero hacer","necesito hacer","voy a hacer","cómo hago","cómo hacer","cómo se hace","hacer una","hacer un","hacer unas","hacer unos","preparar","cocinar","una","un","unas","unos","el","la","los","las"];
        let cleaned=t;
        for(const r of removals) cleaned=cleaned.replace(r,"").trim();
        const nombre=cleaned.trim();
        if(nombre.length>2) matchKeyword=nombre;
      }

      const nombrePlato=matchExacto||matchKeyword||null;
      if(nombrePlato){abrirModoPlato(nombrePlato);return;}
    }
    if(t.includes("revis")||t.includes("categoría")||t.includes("pregunta")){setRevision({paso:0});responder("¡Perfecto! Te pregunto por categorías. Di lo que necesitas o 'nada' para pasar.\n\n"+PREGUNTAS[0].p);return;}
    if(revision!==null){
      const paso=revision.paso,catActual=PREGUNTAS[paso].cat;
      const esNada=["nada","no","no necesito","tengo","ya tengo"].some(w=>t.startsWith(w));
      if(!esNada){const ps=parsearTexto(texto).map(p=>p.categoria==="otros"?{...p,categoria:catActual}:p);procesarProductos(ps);}
      const sig=paso+1;
      if(sig<PREGUNTAS.length){setRevision({paso:sig});if(esNada)responder("👍\n\n"+PREGUNTAS[sig].p);}
      else{setRevision(null);if(esNada)responder("¡Revisión completa! 🎉");}
      return;
    }
    const ps=parsearTexto(texto);
    if(!ps.length){responder("No entendí bien. Prueba: 'leche pan tomates' o 'leche, pan, tomates'.");return;}
    
    // Separate items needing disambiguation from those ready to add
    const listos=ps.filter(p=>!p.necesitaEleccion);
    const ambiguos=ps.filter(p=>p.necesitaEleccion);
    
    if(listos.length>0) procesarProductos(listos);
    
    if(ambiguos.length>0){
      // Show correction modal for the first ambiguous item, queue the rest
      setModalCorreccion({
        original:ambiguos[0].original,
        candidatos:ambiguos[0].candidatos,
        cantidad:ambiguos[0].cantidad,
        unidad:ambiguos[0].unidad,
        pendientes:ambiguos.slice(1),
      });
    }
  };

  const enviar=(txt=input)=>{if(!txt.trim())return;setInput("");setMensajes(p=>[...p,{rol:"usuario",texto:txt.trim()}]);setTimeout(()=>procesarMensaje(txt.trim()),100);};

  const escanearFoto = async (e) => {
    const file = e.target.files&&files[0];
    if(!file) return;
    setScanLoading(true);
    setMensajes(p=>[...p,{rol:"usuario",texto:"📷 Foto enviada — identificando alimentos..."}]);
    try {
      const base64 = await new Promise((res,rej)=>{
        const r=new FileReader();
        r.onload=()=>res(r.result.split(",")[1]);
        r.onerror=()=>rej(new Error("Error leyendo imagen"));
        r.readAsDataURL(file);
      });
      const mediaType = file.type || "image/jpeg";
      const response = await fetch("https://api.anthropic.com/v1/messages",{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({
          model:"claude-sonnet-4-20250514",
          max_tokens:400,
          messages:[{
            role:"user",
            content:[
              {type:"image",source:{type:"base64",media_type:mediaType,data:base64}},
              {type:"text",text:"Analiza esta imagen e identifica todos los alimentos, productos de alimentación o productos del hogar que veas. Responde ÚNICAMENTE con una lista separada por comas de los nombres en español, en singular, sin explicaciones ni texto adicional. Por ejemplo: leche, tomates, pan, queso. Si no ves ningún alimento o producto reconocible, responde solo: NADA"}
            ]
          }]
        })
      });
      const data = await response.json();
      const texto = data.content&&data.content.map(i=>i.text||"").join("").trim();
      if(!texto || texto.toUpperCase()==="NADA"){
        responder("No reconocí ningún alimento en la foto. Intenta con una imagen más clara o de más cerca 🔍");
      } else {
        setMensajes(p=>[...p,{rol:"usuario",texto:`🔍 Detectado: ${texto}`}]);
        setTimeout(()=>procesarMensaje(texto),100);
      }
    } catch(err) {
      responder("No pude analizar la foto. Comprueba tu conexión e inténtalo de nuevo.");
    } finally {
      setScanLoading(false);
      if(cameraRef.current) cameraRef.current.value="";
    }
  };
  // ── Subir archivo (PDF/TXT con lista) ──────────────────────
  const escanearArchivo = async (e) => {
    const file = e.target.files&&files[0];
    if(!file) return;
    setScanLoading(true);
    setMensajes(p=>[...p,{rol:"usuario",texto:`📄 Archivo: ${file.name}`}]);
    try {
      const base64 = await new Promise((res,rej)=>{
        const r=new FileReader();
        r.onload=()=>res(r.result.split(",")[1]);
        r.onerror=()=>rej();
        r.readAsDataURL(file);
      });
      const isImage = file.type.startsWith("image/");
      const isPdf = file.type==="application/pdf";
      let msgContent;
      if(isImage){
        msgContent=[
          {type:"image",source:{type:"base64",media_type:file.type,data:base64}},
          {type:"text",text:"Identifica todos los alimentos o productos del hogar que veas. Responde ÚNICAMENTE con una lista separada por comas en español singular. Si no hay ninguno responde: NADA"}
        ];
      } else if(isPdf){
        msgContent=[
          {type:"document",source:{type:"base64",media_type:"application/pdf",data:base64}},
          {type:"text",text:"Extrae todos los alimentos o productos del hogar que encuentres en este documento. Responde ÚNICAMENTE con una lista separada por comas en español singular. Si no hay ninguno responde: NADA"}
        ];
      } else {
        // text file
        const text = atob(base64);
        msgContent=[{type:"text",text:`Extrae todos los alimentos o productos del hogar de este texto: "${text}". Responde ÚNICAMENTE con una lista separada por comas en español singular. Si no hay ninguno responde: NADA`}];
      }
      const response = await fetch("https://api.anthropic.com/v1/messages",{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:400,messages:[{role:"user",content:msgContent}]})
      });
      const data = await response.json();
      const texto = data.content&&data.content.map(i=>i.text||"").join("").trim();
      if(!texto||texto.toUpperCase()==="NADA"){
        responder("No encontré alimentos en el archivo 🤔");
      } else {
        setMensajes(p=>[...p,{rol:"usuario",texto:`🔍 Detectado: ${texto}`}]);
        setTimeout(()=>procesarMensaje(texto),100);
      }
    } catch { responder("Error procesando el archivo. Inténtalo de nuevo."); }
    finally { setScanLoading(false); if(fileRef.current) fileRef.current.value=""; }
  };

  // ── Grabación de voz ────────────────────────────────────────
  const iniciarGrabacion = () => {
    const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
    if(!SR){
      responder("🎤 Tu navegador no soporta reconocimiento de voz. En iPhone usa Safari, o dicta con el teclado (mantén pulsado el 🎤 del teclado).");
      return;
    }
    try {
      const rec=new SR();
      rec.lang="es-ES";
      rec.continuous=false;
      rec.interimResults=true;
      rec.maxAlternatives=1;
      mediaRecRef.current=rec;
      setRecording(true);
      setRecSeconds(0);
      setInput("");
      recTimerRef.current=setInterval(()=>setRecSeconds(s=>s+1),1000);
      rec.onresult=(e)=>{
        const transcript=Array.from(e.results).map(r=>r[0].transcript).join("");
        setInput(transcript);
      };
      rec.onend=()=>{
        clearInterval(recTimerRef.current);
        setRecording(false);
        setInput(prev=>{
          if(prev.trim()){
            setTimeout(()=>enviar(prev.trim()),150);
          }
          return "";
        });
      };
      rec.onerror=(e)=>{
        clearInterval(recTimerRef.current);
        setRecording(false);
        if(e.error==="not-allowed"){
          responder("🎤 Permiso de micrófono denegado. Ve a Ajustes → Safari → Micrófono y actívalo.");
        } else if(e.error!=="aborted"){
          responder("🎤 No te entendí. Intenta de nuevo en un lugar silencioso.");
        }
      };
      rec.start();
    } catch(err) {
      setRecording(false);
      responder("🎤 No pude iniciar el micrófono: "+err.message);
    }
  };
  const pararGrabacion = () => {
    if(mediaRecRef.current&&mediaRecRef.current.stop){
      try { mediaRecRef.current.stop(); } catch(e){}
    }
    clearInterval(recTimerRef.current);
    setRecording(false);
  };

  const cambiarCantidad=(id,delta)=>setLista(p=>p.map(i=>{
    if(i.id!==id)return i;
    const isPescado=i.categoria==="pescados"||i.categoria==="marisco";
    const n=isPescado?Math.max(1,Math.round(i.cantidad+delta)):+(i.cantidad+delta).toFixed(2);
    return n<=0?null:{...i,cantidad:n,unidad:isPescado?"ud":i.unidad};
  }).filter(Boolean));
  const toggleComprado=(id)=>setLista(p=>p.map(i=>i.id===id?{...i,comprado:!i.comprado}:i));
  const eliminar=(id)=>setLista(p=>p.filter(i=>i.id!==id));
  const limpiarComprados=()=>{
    // If there are comprados, show stats modal first
    if(lista.some(i=>i.comprado)){
      setItemsConfirmados(lista.filter(i=>i.comprado).map(i=>i.id));
      setModalConfirmarBorrar(true);
    }
  };
  const marcarTodo=()=>setLista(p=>p.map(i=>({...i,comprado:true})));
  const guardarEstadisticaCompra=(itemsComprados)=>{
    const ahora=new Date();
    // Usar fecha LOCAL (no UTC) para evitar el bug de zona horaria España UTC+1/+2
    const localStr=(d)=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
    const dia=localStr(ahora);
    const mes=`${ahora.getFullYear()}-${String(ahora.getMonth()+1).padStart(2,"0")}`;
    const fecha=ahora.toLocaleDateString("es-ES",{day:"2-digit",month:"2-digit",year:"numeric"});
    // Calcular lunes de la semana en hora local
    const lunes=new Date(ahora);
    const dow=ahora.getDay(); // 0=Dom,1=Lun,...,6=Sab
    const diasDesdelunes=dow===0?6:dow-1; // cuántos días hay que restar para llegar al lunes
    lunes.setDate(ahora.getDate()-diasDesdelunes);
    const semana=localStr(lunes);
    // Cálculo de precios inline
    const CATS_POR_KILO_LOCAL=new Set(["carnes","charcuteria","verduras","frutas","legumbres","despensa"]);
    const CATS_POR_UD_LOCAL=new Set(["pescados","marisco"]);
    const calcPrecio=(singular,cantidad,unidad,categoria)=>{
      const precio=precios[singular.toLowerCase()]||PRECIOS_BASE[singular.toLowerCase()]||null;
      if(!precio)return 0;
      if(CATS_POR_UD_LOCAL.has(categoria)) return precio*cantidad;
      if(unidad==="tsp") return precio*(cantidad/40);
      if(unidad==="tbsp") return precio*(cantidad/13);
      if(unidad==="g") return CATS_POR_KILO_LOCAL.has(categoria)?precio*(cantidad/1000):precio*cantidad;
      if(unidad==="kg") return precio*cantidad;
      if(unidad==="ml") return precio*(cantidad/1000);
      if(unidad==="L") return precio*cantidad;
      return precio*cantidad;
    };
    const items=itemsComprados.map(i=>{
      return {nombre:i.singular,emoji:getItemEmoji(i.singular,(CATEGORIAS[i.categoria]||CATEGORIAS.otros).emoji),precio:calcPrecio(i.singular,i.cantidad,i.unidad,i.categoria),cantidad:i.cantidad,unidad:i.unidad,categoria:i.categoria};
    });
    const total=items.reduce((s,i)=>s+i.precio,0);
    const entrada={id:Date.now(),fecha,semana,mes,dia,items,total};
    setHistorialGasto(prev=>[entrada,...prev].slice(0,120));
  };

  const guardarEnHistorial=()=>{
    if(lista.length===0)return;
    const entrada={
      id:Date.now(),
      fecha:new Date().toLocaleDateString("es-ES",{day:"2-digit",month:"short",year:"numeric"}),
      nombre:`Compra del ${new Date().toLocaleDateString("es-ES",{weekday:"long",day:"numeric",month:"long"})}`,
      items:lista.map(i=>({singular:i.singular,plural:i.plural,cantidad:i.cantidad,unidad:i.unidad,categoria:i.categoria}))
    };
    setHistorialListas(prev=>[entrada,...prev].slice(0,10));
  };

  const generarListaDesdeMenu=()=>{
    const base=Object.fromEntries(Object.entries(RECETAS_BASE).map(([k,v])=>[k,v.map(i=>({...i,singular:i.nombre}))]));
    const todos={...base,...recetasMemoria};
    const conteo={};
    // Each slot: {platos:[], personas:4} OR legacy string/array
    Object.values(menuSemanal).forEach(slot=>{
      const platos=(slot&&slot.platos)||(Array.isArray(slot)?slot:[slot]);
      const personas=(slot&&slot.personas)||2;
      platos.forEach(plato=>{
        const ings=todos[plato.toLowerCase()];
        if(!ings)return;
        ings.forEach(ing=>{
          const nombre=ing.singular||ing.nombre||"";
          if(!nombre)return;
          const norm=normalizar(nombre);
          const singular=norm?norm.singular:nombre.charAt(0).toUpperCase()+nombre.slice(1).toLowerCase();
          const plural=norm?norm.plural:nombre+"s";
          const categoria=norm?norm.categoria:(ing.categoria||"otros");
          const esMariscoFish=categoria==="pescados"||categoria==="marisco";
          // Force ud for fish/seafood
          let cantEscalada, unidadFinal;
          if(esMariscoFish&&(ing.unidad==="g"||ing.unidad==="kg")){
            const cantUd=ing.unidad==="g"?Math.max(1,Math.round((ing.cantidad||1)/400)):Math.max(1,Math.round(ing.cantidad||1));
            cantEscalada=Math.max(1,Math.round(cantUd*personas/4));
            unidadFinal="ud";
          } else {
            cantEscalada=+((ing.cantidad||1)*personas/4).toFixed(2);
            unidadFinal=esMariscoFish?"ud":(ing.unidad||"ud");
          }
          if(!conteo[singular]){
            conteo[singular]={singular,plural,nombre:singular,cantidad:cantEscalada,unidad:unidadFinal,categoria,corregido:false};
          } else {
            conteo[singular].cantidad=+(conteo[singular].cantidad+cantEscalada).toFixed(2);
          }
        });
      });
    });
    const prods=Object.values(conteo);
    if(prods.length===0){responder("No encontré ingredientes para los platos del menú. Asegúrate de que están en la base de datos.");return;}
    procesarProductos(prods);
    responder(`📅 Lista generada desde el menú semanal — ${prods.length} ingredientes añadidos.`);
    setModalMenuSemanal(false);
  };

  const elegirCorreccion=(candidato)=>{
    if(!modalCorreccion)return;
    // Save word to memory so we never ask again
    const palabraOriginal=modalCorreccion.original.toLowerCase().trim();
    setPalabrasMemoria(prev=>({...prev,[palabraOriginal]:{singular:candidato.singular,categoria:candidato.categoria,emoji:candidato.emoji||""}}));
    // Add the chosen product to the list
    const norm=normalizar(candidato.singular);
    const prod={
      singular:candidato.singular,
      plural:norm?norm.plural:candidato.singular+"s",
      nombre:candidato.singular,
      cantidad:modalCorreccion.cantidad||1,
      unidad:modalCorreccion.unidad||"ud",
      categoria:candidato.categoria,
      corregido:true,
      original:modalCorreccion.original,
    };
    procesarProductos([prod]);
    
    // Process next pending ambiguous item or close
    const sig=modalCorreccion.pendientes&&modalCorreccion.pendientes[0];
    if(sig){
      setModalCorreccion({
        original:sig.original,
        candidatos:sig.candidatos,
        cantidad:sig.cantidad,
        unidad:sig.unidad,
        pendientes:modalCorreccion.pendientes.slice(1),
      });
    } else {
      setModalCorreccion(null);
    }
  };

  const descartarCorreccion=()=>{
    const sig=(modalCorreccion&&modalCorreccion.pendientes&&modalCorreccion.pendientes[0]);
    if(sig){
      setModalCorreccion({
        original:sig.original,
        candidatos:sig.candidatos,
        cantidad:sig.cantidad,
        unidad:sig.unidad,
        pendientes:modalCorreccion.pendientes.slice(1),
      });
    } else {
      setModalCorreccion(null);
    }
  };

  const toggleFavorito=(singular)=>setFavoritos(prev=>({...prev,[singular.toLowerCase()]:!prev[singular.toLowerCase()]}));
  const cargarFavoritos=()=>{
    const favs=Object.entries(favoritos).filter(([,v])=>v).map(([k])=>k);
    if(favs.length===0){responder("No tienes productos favoritos aún. Márcalos con ⭐ en la lista.");return;}
    const prods=favs.map(sg=>{
      const norm=normalizar(sg);
      return {singular:norm?norm.singular:sg,plural:norm?norm.plural:sg+"s",nombre:sg,cantidad:1,unidad:"ud",categoria:catOverrides[sg]||(normalizar(sg)||{}).categoria||"otros",corregido:false};
    });
    procesarProductos(prods);
    responder(`⭐ ${favs.length} favorito${favs.length!==1?"s":""} añadidos a la lista.`);
  };
  const desmarcarTodo=()=>setLista(p=>p.map(i=>({...i,comprado:false})));
  const borrarTodo=()=>{
    // Save stats for all items before clearing
    const comprados=lista.filter(i=>i.comprado);
    const noComprados=lista.filter(i=>!i.comprado);
    if(comprados.length>0) guardarEstadisticaCompra(comprados);
    setLista([]);
    setModalBorrar(false);
    setModalConfirmarBorrar(false);
    const msg=comprados.length>0
      ? `🗑️ Lista borrada. ${comprados.length} comprado${comprados.length!==1?"s":""} guardados en estadísticas.`
      : "🗑️ Lista borrada. ¡Empezamos de cero!";
    responder(msg);
  };
  const abrirConfirmarBorrar=()=>{
    setModalBorrar(false);
    // Pre-mark ALL items as purchased — user can uncheck those they did not get
    setItemsConfirmados(lista.map(i=>i.id));
    setModalConfirmarBorrar(true);
  };

  const pendientes=lista.filter(i=>!i.comprado).length;
  const compradosN=lista.filter(i=>i.comprado).length;
  const progreso=lista.length>0?Math.round((compradosN/lista.length)*100):0;
  const porCategoria=Object.entries(CATEGORIAS).map(([k,c])=>({k,c,items:lista.filter(i=>i.categoria===k&&!i.comprado)})).filter(g=>g.items.length>0);
  const listaOrdenada = [...lista].sort((a,b)=>{
    const oa=ORDEN_SUPER.indexOf(a.categoria);
    const ob=ORDEN_SUPER.indexOf(b.categoria);
    return (oa===-1?99:oa)-(ob===-1?99:ob);
  });
  const porCategoriaOrdenada = ORDEN_SUPER
    .map(k=>({k,c:CATEGORIAS[k]||CATEGORIAS.otros,items:listaOrdenada.filter(i=>i.categoria===k&&!i.comprado)}))
    .filter(g=>g.items.length>0);
  const CATS_MEDIO = new Set(["carnes","charcuteria","verduras","frutas","legumbres","despensa"]);
  const CATS_ENTERA = new Set(["pescados","marisco"]); // siempre unidades enteras
  const step=(u,categoria)=>{
    if(["kg","g","L","ml"].includes(u)) return 0.5;
    if(u==="ud"&&CATS_ENTERA.has(categoria)) return 1;
    if(u==="ud"&&CATS_MEDIO.has(categoria)) return 0.5;
    return 1;
  };
  // Categorías donde el precio base es €/kg (no €/unidad)
  const CATS_POR_KILO = new Set(["carnes","charcuteria","verduras","frutas","legumbres","despensa"]);
  // Pescados y marisco: precio es por unidad (€/ud), no por kg
  const CATS_POR_UD = new Set(["pescados","marisco"]);

  const getPrecioBase=(singular)=>precios[singular.toLowerCase()]||PRECIOS_BASE[singular.toLowerCase()]||null;

  // Calculates the actual cost for an item considering units
  const calcularCoste=(singular, cantidad, unidad, categoria)=>{
    const precio=getPrecioBase(singular);
    if(!precio)return null;
    // Pescados y marisco: precio es €/ud siempre
    if(CATS_POR_UD.has(categoria)){
      return precio*cantidad;
    }
    const esPorKilo=CATS_POR_KILO.has(categoria);
    if(unidad==="tsp") return precio*(cantidad/40);
    if(unidad==="tbsp") return precio*(cantidad/13);
    if(unidad==="g"){
      return esPorKilo ? precio*(cantidad/1000) : precio*cantidad;
    }
    if(unidad==="kg"){
      return precio*cantidad;
    }
    if(unidad==="ml"){
      return precio*(cantidad/1000);
    }
    if(unidad==="L"){
      return precio*cantidad;
    }
    return precio*cantidad;
  };

  // For display in list item (returns formatted string or null)
  const getPrecioDisplay=(item)=>{
    const coste=calcularCoste(item.singular,item.cantidad,item.unidad,item.categoria);
    return coste?coste:null;
  };

  const presupuestoTotal=lista.filter(i=>!i.comprado).reduce((sum,i)=>{
    const c=calcularCoste(i.singular,i.cantidad,i.unidad,i.categoria);
    return c?sum+c:sum;
  },0);
  const presupuestoComprado=lista.filter(i=>i.comprado).reduce((sum,i)=>{
    const c=calcularCoste(i.singular,i.cantidad,i.unidad,i.categoria);
    return c?sum+c:sum;
  },0);
  // Detectar productos recurrentes tras 3+ compras
  const productosRecurrentes = historialGasto.length>=3 ? (()=>{
    const freq={};
    historialGasto.forEach(e=>e.items.forEach(i=>{freq[i.nombre]=(freq[i.nombre]||0)+1;}));
    return Object.entries(freq)
      .filter(([,n])=>n>=3)
      .sort(([,a],[,b])=>b-a)
      .slice(0,10)
      .map(([nombre])=>nombre);
  })() : [];

  // ── Cálculo de alertas de Mi Hogar ──────────────────────────
  const alertasHogar = Object.entries(CONSUMO_BASE).map(([producto,datos])=>{
    const ultimaFecha=hogar.ultimaCompra[producto];
    if(!ultimaFecha)return null;
    const diasPorPersona=datos.dias;
    const factor=MODO_FACTOR[hogar.modo]||1;
    const diasTotales=Math.round(diasPorPersona/(hogar.personas*factor));
    const fechaCompra=new Date(ultimaFecha);
    const hoy=new Date();
    const diasTranscurridos=Math.floor((hoy-fechaCompra)/(1000*60*60*24));
    const diasRestantes=diasTotales-diasTranscurridos;
    return {producto,datos,diasRestantes,diasTotales,urgencia:diasRestantes<=0?"rojo":diasRestantes<=3?"naranja":diasRestantes<=7?"amarillo":"verde"};
  }).filter(Boolean).sort((a,b)=>a.diasRestantes-b.diasRestantes);

  const catMasUsada=Object.entries(CATEGORIAS).map(([k,c])=>({k,c,n:lista.filter(i=>i.categoria===k).length})).sort((a,b)=>b.n-a.n)[0];

  return (
    <div className="outer-bg">
      <div className="phone-shell">
        <div className="phone-notch"/>
        <div className="phone-screen" style={{background:T.bg,fontFamily:"'DM Sans',system-ui,sans-serif",color:T.text,transition:"background 0.3s,color 0.3s"}}>
        <div className="phone-inner">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700;800&display=swap');
        *{box-sizing:border-box;}
        ::-webkit-scrollbar{width:0;}
        @keyframes fadeUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
        @keyframes pulse{0%,100%{opacity:1}50%{opacity:0.4}}
        .msg{animation:fadeUp 0.2s ease;}
        .menu-item:hover{opacity:0.75;} .menu-item{cursor:pointer;transition:opacity 0.15s;}
        html,body,#root{height:100%;margin:0;padding:0;background:#1a1a2e;}
        .phone-shell{position:relative;width:390px;height:844px;border-radius:50px;background:#111;box-shadow:0 0 0 2px #333,0 0 0 4px #555,0 30px 80px rgba(0,0,0,0.6),inset 0 0 0 2px #222;overflow:hidden;flex-shrink:0;}
        .phone-notch{position:absolute;top:0;left:50%;transform:translateX(-50%);width:126px;height:34px;background:#111;border-radius:0 0 20px 20px;z-index:100;}
        .phone-screen{position:absolute;inset:0;border-radius:48px;overflow:hidden;display:flex;flex-direction:column;}
        .outer-bg{min-height:100vh;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,#0f0c29,#302b63,#24243e);padding:20px;}
        .phone-inner{width:100%;height:100%;overflow:hidden;display:flex;flex-direction:column;position:relative;}
        @media(max-width:430px){.outer-bg{padding:0;background:transparent;}.phone-shell{width:100vw!important;height:100dvh!important;border-radius:0!important;box-shadow:none!important;}.phone-notch{display:none;}.phone-screen{border-radius:0!important;}}
        .drag-over-cat{outline:2px dashed #0ea5e9!important;outline-offset:2px;background:rgba(14,165,233,0.08)!important;}
        .dragging-item{opacity:0.4;transform:scale(0.97);}
      `}</style>

      {menuOpen&&<div onClick={()=>setMenuOpen(false)} style={{position:"absolute",inset:0,background:T.overlay,zIndex:40,backdropFilter:"blur(2px)"}}/>}

      {/* MENÚ */}
      <div style={{position:"absolute",top:0,left:menuOpen?0:-300,width:270,height:"100%",background:T.menuBg,zIndex:50,boxShadow:"4px 0 24px rgba(0,0,0,0.18)",transition:"left 0.28s cubic-bezier(0.4,0,0.2,1)",display:"flex",flexDirection:"column",borderRight:`1px solid ${T.border}`}}>
        <div style={{padding:"40px 20px 16px",borderBottom:`1px solid ${T.border}`,display:"flex",alignItems:"center",gap:12}}>
          <div style={{width:42,height:42,borderRadius:12,overflow:"hidden",flexShrink:0}}><img src={ICONS_BY_TEMA[tema]||ICONS_BY_TEMA["claro"]} alt="" style={{width:"100%",height:"100%",objectFit:"cover"}}/></div>
          <div><div style={{fontWeight:800,fontSize:15,color:T.text}}>La Compra</div><div style={{fontSize:11,color:T.textSub}}>{lista.length} producto{lista.length!==1?"s":""}</div></div>
        </div>
        <div style={{flex:1,overflowY:"auto",padding:"8px 0"}}>

          {/* ── RESUMEN RÁPIDO ── */}
          {lista.length>0&&(
            <div style={{margin:"0 14px 8px",background:T.accent+"12",borderRadius:14,padding:"10px 14px",border:`1px solid ${T.accent}22`}}>
              <div style={{display:"flex",justifyContent:"space-around",textAlign:"center"}}>
                <div><div style={{fontSize:18,fontWeight:800,color:T.accent}}>{lista.length}</div><div style={{fontSize:10,color:T.textSub}}>Total</div></div>
                <div style={{width:1,background:T.border}}/>
                <div><div style={{fontSize:18,fontWeight:800,color:"#f59e0b"}}>{pendientes}</div><div style={{fontSize:10,color:T.textSub}}>Pendientes</div></div>
                <div style={{width:1,background:T.border}}/>
                <div><div style={{fontSize:18,fontWeight:800,color:"#22c55e"}}>{compradosN}</div><div style={{fontSize:10,color:T.textSub}}>Comprados</div></div>
              </div>
              <div style={{marginTop:8,background:T.progressBg,borderRadius:99,height:4,overflow:"hidden"}}>
                <div style={{height:"100%",width:`${progreso}%`,background:`linear-gradient(90deg,${T.accent},${T.accentDark})`,borderRadius:99,transition:"width 0.4s"}}/>
              </div>
            </div>
          )}

          {/* ══ 1. PLANIFICACIÓN ══════════════════════════════════ */}
          <div style={{padding:"8px 20px 4px",fontSize:10,fontWeight:800,color:T.textSub,textTransform:"uppercase",letterSpacing:1.2,display:"flex",alignItems:"center",gap:6}}>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><rect x="1" y="2" width="10" height="9" rx="1.5" stroke={T.textSub} strokeWidth="1.2" fill="none"/><line x1="1" y1="5" x2="11" y2="5" stroke={T.textSub} strokeWidth="1.2"/><line x1="4" y1="1" x2="4" y2="3.5" stroke={T.textSub} strokeWidth="1.2" strokeLinecap="round"/><line x1="8" y1="1" x2="8" y2="3.5" stroke={T.textSub} strokeWidth="1.2" strokeLinecap="round"/><line x1="3" y1="7.5" x2="9" y2="7.5" stroke={T.textSub} strokeWidth="1" strokeLinecap="round"/><line x1="3" y1="9.5" x2="7" y2="9.5" stroke={T.textSub} strokeWidth="1" strokeLinecap="round"/></svg>
            Planificación
          </div>
          {[
            {icon:_calIcon,bg:"#ef444415",label:"Menú semanal",sub:_calSub,fn:()=>{setModalMenuSemanal(true);setMenuOpen(false);},isCalendar:true},
            {icon:"🎉",bg:"#f9731615",label:"Modo evento",sub:"Barbacoa, cumpleaños, viaje...",fn:()=>{setModalEvento(true);setMenuOpen(false);}},
            {icon:"🔔",bg:"#6366f115",label:"Recordatorios",sub:`${recordatorios.filter(r=>!r.completado).length} activo${recordatorios.filter(r=>!r.completado).length!==1?"s":""}`,fn:()=>{setModalRecordatorios(true);setMenuOpen(false);}},
            {icon:"🏡",bg:"#22c55e15",label:"Mi Hogar",sub:`${hogar.personas} persona${hogar.personas!==1?"s":""} · ${alertasHogar.filter(a=>a.urgencia==="rojo"||a.urgencia==="naranja").length} alertas`,fn:()=>{setModalHogar(true);setMenuOpen(false);}},
          ].map(({icon,bg,label,sub,fn,isCalendar})=>(
            <div key={label} className="menu-item" onClick={fn} style={{display:"flex",alignItems:"center",gap:12,padding:"10px 20px"}}>
              {isCalendar?(
                <div style={{width:36,height:36,borderRadius:10,background:"#ef444415",border:"2px solid #ef4444",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",flexShrink:0,overflow:"hidden"}}>
                  <div style={{background:"#ef4444",width:"100%",textAlign:"center",fontSize:7,fontWeight:800,color:"#fff",lineHeight:"14px",letterSpacing:0.5}}>{_calMon}</div>
                  <div style={{fontSize:15,fontWeight:800,color:"#ef4444",lineHeight:"22px"}}>{_calDay}</div>
                </div>
              ):(
                <div style={{width:36,height:36,borderRadius:10,background:bg,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,flexShrink:0}}>{icon}</div>
              )}
              <div style={{flex:1}}><div style={{fontSize:14,fontWeight:600,color:T.text}}>{label}</div><div style={{fontSize:11,color:T.textSub}}>{sub}</div></div>
            </div>
          ))}

          <div style={{height:1,background:T.border,margin:"8px 14px"}}/>

          {/* ══ 2. COCINA ════════════════════════════════════════ */}
          <div style={{padding:"8px 20px 4px",fontSize:10,fontWeight:800,color:T.textSub,textTransform:"uppercase",letterSpacing:1.2}}>🍳 Cocina</div>
          {[
            {icon:"📚",bg:T.accent+"15",label:"Mis Platos",sub:"Diario · Especial · Cena ligera",fn:()=>{setModalBiblioteca(true);setMenuOpen(false);}},
            {icon:"👨‍🍳",bg:T.accent+"15",label:"Modo receta",sub:"Pasos, temperatura y utensilios",fn:()=>{setModalReceta({nombre:null,personas:2,ingredientes:[],pasos:[],loading:false,selector:true});setMenuOpen(false);}},
            {icon:"🗂️",bg:T.accent+"15",label:"Gestionar alimentos",sub:"Grupos · Alimentos · Platos",fn:()=>{setModalGestor(true);setMenuOpen(false);}},
            {icon:"🔄",bg:T.accent+"15",label:"Revisión por categorías",sub:"Repasar qué te falta",fn:()=>{setVista("chat");setRevision({paso:0});responder("¡Vamos a repasar! Di lo que necesitas o 'nada' para pasar.\n\n"+PREGUNTAS[0].p);setMenuOpen(false);}},
          ].map(({icon,bg,label,sub,fn,isCalendar})=>(
            <div key={label} className="menu-item" onClick={fn} style={{display:"flex",alignItems:"center",gap:12,padding:"10px 20px"}}>
              {isCalendar?(
                <div style={{width:36,height:36,borderRadius:10,background:"#ef444415",border:"2px solid #ef4444",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",flexShrink:0,overflow:"hidden"}}>
                  <div style={{background:"#ef4444",width:"100%",textAlign:"center",fontSize:7,fontWeight:800,color:"#fff",lineHeight:"14px",letterSpacing:0.5}}>{_calMon}</div>
                  <div style={{fontSize:15,fontWeight:800,color:"#ef4444",lineHeight:"22px"}}>{_calDay}</div>
                </div>
              ):(
                <div style={{width:36,height:36,borderRadius:10,background:bg,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,flexShrink:0}}>{icon}</div>
              )}
              <div style={{flex:1}}><div style={{fontSize:14,fontWeight:600,color:T.text}}>{label}</div><div style={{fontSize:11,color:T.textSub}}>{sub}</div></div>
            </div>
          ))}

          <div style={{height:1,background:T.border,margin:"8px 14px"}}/>

          {/* ══ 3. MI COMPRA ═════════════════════════════════════ */}
          <div style={{padding:"8px 20px 4px",fontSize:10,fontWeight:800,color:T.textSub,textTransform:"uppercase",letterSpacing:1.2}}>🛒 Mi compra</div>
          {[
            {icon:"⭐",bg:"#f59e0b15",label:"Favoritos",sub:`${Object.values(favoritos).filter(Boolean).length} producto${Object.values(favoritos).filter(Boolean).length!==1?"s":""} habitual${Object.values(favoritos).filter(Boolean).length!==1?"es":""}`,fn:()=>{setModalFavoritos(true);setMenuOpen(false);}},
            {icon:"🏠",bg:"#10b98115",label:"Mi despensa",sub:`${Object.keys(despensa).length} producto${Object.keys(despensa).length!==1?"s":""} en casa`,fn:()=>{setModalDespensa(true);setMenuOpen(false);}},
            {icon:"🕐",bg:"#8b5cf615",label:"Historial de listas",sub:`${historialListas.length} lista${historialListas.length!==1?"s":""} guardada${historialListas.length!==1?"s":""}`,fn:()=>{guardarEnHistorial();setModalHistorial(true);setMenuOpen(false);}},
          ].map(({icon,bg,label,sub,fn,isCalendar})=>(
            <div key={label} className="menu-item" onClick={fn} style={{display:"flex",alignItems:"center",gap:12,padding:"10px 20px"}}>
              {isCalendar?(
                <div style={{width:36,height:36,borderRadius:10,background:"#ef444415",border:"2px solid #ef4444",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",flexShrink:0,overflow:"hidden"}}>
                  <div style={{background:"#ef4444",width:"100%",textAlign:"center",fontSize:7,fontWeight:800,color:"#fff",lineHeight:"14px",letterSpacing:0.5}}>{_calMon}</div>
                  <div style={{fontSize:15,fontWeight:800,color:"#ef4444",lineHeight:"22px"}}>{_calDay}</div>
                </div>
              ):(
                <div style={{width:36,height:36,borderRadius:10,background:bg,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,flexShrink:0}}>{icon}</div>
              )}
              <div style={{flex:1}}><div style={{fontSize:14,fontWeight:600,color:T.text}}>{label}</div><div style={{fontSize:11,color:T.textSub}}>{sub}</div></div>
            </div>
          ))}

          <div style={{height:1,background:T.border,margin:"8px 14px"}}/>

          {/* ══ 4. ECONOMÍA ══════════════════════════════════════ */}
          <div style={{padding:"8px 20px 4px",fontSize:10,fontWeight:800,color:T.textSub,textTransform:"uppercase",letterSpacing:1.2}}>💰 Economía</div>
          {[
            {icon:"💰",bg:"#f59e0b15",label:"Presupuesto",sub:presupuestoTotal>0?`~${presupuestoTotal.toFixed(2)} € estimado`:"Asigna precios a tus productos",fn:()=>{setModalPresupuesto(true);setMenuOpen(false);}},
            {icon:"📊",bg:T.progressBg,label:"Estadísticas de gasto",sub:historialGasto.length>0?`${historialGasto.length} compra${historialGasto.length!==1?"s":""} registrada${historialGasto.length!==1?"s":""}`:"Sin datos aún",fn:()=>{setModalEstadisticas(true);setMenuOpen(false);}},
          ].map(({icon,bg,label,sub,fn,isCalendar})=>(
            <div key={label} className="menu-item" onClick={fn} style={{display:"flex",alignItems:"center",gap:12,padding:"10px 20px"}}>
              {isCalendar?(
                <div style={{width:36,height:36,borderRadius:10,background:"#ef444415",border:"2px solid #ef4444",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",flexShrink:0,overflow:"hidden"}}>
                  <div style={{background:"#ef4444",width:"100%",textAlign:"center",fontSize:7,fontWeight:800,color:"#fff",lineHeight:"14px",letterSpacing:0.5}}>{_calMon}</div>
                  <div style={{fontSize:15,fontWeight:800,color:"#ef4444",lineHeight:"22px"}}>{_calDay}</div>
                </div>
              ):(
                <div style={{width:36,height:36,borderRadius:10,background:bg,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,flexShrink:0}}>{icon}</div>
              )}
              <div style={{flex:1}}><div style={{fontSize:14,fontWeight:600,color:T.text}}>{label}</div><div style={{fontSize:11,color:T.textSub}}>{sub}</div></div>
            </div>
          ))}

          <div style={{height:1,background:T.border,margin:"8px 14px"}}/>

          {/* ══ 5. ACCIONES DE LISTA ═════════════════════════════ */}
          <div style={{padding:"8px 20px 4px",fontSize:10,fontWeight:800,color:T.textSub,textTransform:"uppercase",letterSpacing:1.2}}>📋 Acciones</div>
          {[
            {icon:"✅",bg:T.progressBg,label:"Marcar todo comprado",sub:`${pendientes} pendiente${pendientes!==1?"s":""}`,fn:()=>{marcarTodo();setMenuOpen(false);}},
            {icon:"↩️",bg:T.progressBg,label:"Desmarcar todo",sub:"Volver todo a pendiente",fn:()=>{desmarcarTodo();setMenuOpen(false);}},
            {icon:"🧹",bg:T.progressBg,label:"Limpiar comprados",sub:`Quitar ${compradosN} marcado${compradosN!==1?"s":""}`,fn:()=>{limpiarComprados();setMenuOpen(false);}},
          ].map(({icon,bg,label,sub,fn,isCalendar})=>(
            <div key={label} className="menu-item" onClick={fn} style={{display:"flex",alignItems:"center",gap:12,padding:"10px 20px"}}>
              {isCalendar?(
                <div style={{width:36,height:36,borderRadius:10,background:"#ef444415",border:"2px solid #ef4444",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",flexShrink:0,overflow:"hidden"}}>
                  <div style={{background:"#ef4444",width:"100%",textAlign:"center",fontSize:7,fontWeight:800,color:"#fff",lineHeight:"14px",letterSpacing:0.5}}>{_calMon}</div>
                  <div style={{fontSize:15,fontWeight:800,color:"#ef4444",lineHeight:"22px"}}>{_calDay}</div>
                </div>
              ):(
                <div style={{width:36,height:36,borderRadius:10,background:bg,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,flexShrink:0}}>{icon}</div>
              )}
              <div style={{flex:1}}><div style={{fontSize:14,fontWeight:600,color:T.text}}>{label}</div><div style={{fontSize:11,color:T.textSub}}>{sub}</div></div>
            </div>
          ))}

          {/* Toggles */}
          <div className="menu-item" onClick={()=>{setDeteccionAutomatica(v=>!v);}} style={{display:"flex",alignItems:"center",gap:12,padding:"10px 20px"}}>
            <div style={{width:36,height:36,borderRadius:10,background:deteccionAutomatica?"#22c55e15":T.progressBg,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,flexShrink:0}}>🔄</div>
            <div style={{flex:1}}><div style={{fontSize:14,fontWeight:600,color:deteccionAutomatica?"#22c55e":T.text}}>Sugerencias automáticas</div><div style={{fontSize:11,color:T.textSub}}>{historialGasto.length>=3?`${productosRecurrentes.length} productos recurrentes`:"Activa tras 3 compras"}</div></div>
            <div style={{width:36,height:20,borderRadius:99,background:deteccionAutomatica?"#22c55e":T.progressBg,position:"relative",transition:"background 0.2s",flexShrink:0}}>
              <div style={{position:"absolute",top:2,left:deteccionAutomatica?18:2,width:16,height:16,borderRadius:99,background:"#fff",transition:"left 0.2s",boxShadow:"0 1px 4px rgba(0,0,0,0.2)"}}/>
            </div>
          </div>
          <div className="menu-item" onClick={()=>{setMostrarPrecios(v=>!v);}} style={{display:"flex",alignItems:"center",gap:12,padding:"10px 20px"}}>
            <div style={{width:36,height:36,borderRadius:10,background:mostrarPrecios?"#f59e0b15":T.progressBg,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,flexShrink:0}}>🏷️</div>
            <div style={{flex:1}}><div style={{fontSize:14,fontWeight:600,color:mostrarPrecios?"#f59e0b":T.text}}>Mostrar precios</div><div style={{fontSize:11,color:T.textSub}}>{mostrarPrecios?"Precios visibles en lista":"Precios ocultos"}</div></div>
            <div style={{width:36,height:20,borderRadius:99,background:mostrarPrecios?"#f59e0b":T.progressBg,position:"relative",transition:"background 0.2s",flexShrink:0}}>
              <div style={{position:"absolute",top:2,left:mostrarPrecios?18:2,width:16,height:16,borderRadius:99,background:"#fff",transition:"left 0.2s",boxShadow:"0 1px 4px rgba(0,0,0,0.2)"}}/>
            </div>
          </div>
          <div className="menu-item" onClick={()=>{setModalConfirmarBorrar(true);setMenuOpen(false);}} style={{display:"flex",alignItems:"center",gap:12,padding:"10px 20px"}}>
            <div style={{width:36,height:36,borderRadius:10,background:"#ef444415",display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,flexShrink:0}}>🗑️</div>
            <div style={{flex:1}}><div style={{fontSize:14,fontWeight:600,color:"#ef4444"}}>Borrar lista</div><div style={{fontSize:11,color:T.textSub}}>Guardar estadísticas y borrar</div></div>
          </div>

          <div style={{height:1,background:T.border,margin:"8px 14px"}}/>

          {/* ══ 6. APARIENCIA ════════════════════════════════════ */}
          <div style={{padding:"8px 20px 4px",fontSize:10,fontWeight:800,color:T.textSub,textTransform:"uppercase",letterSpacing:1.2}}>🎨 Apariencia</div>
          <div style={{display:"flex",flexWrap:"wrap",gap:8,padding:"6px 16px 12px"}}>
            {Object.entries(TEMAS).map(([key,t])=>{
              const isActive=tema===key;
              return(
                <button key={key} onClick={()=>{setTema(key);}} style={{
                  width:"calc(33.333% - 6px)",padding:"10px 6px",borderRadius:14,
                  border:"2px solid "+(isActive?t.accent:T.border),
                  background:t.bg,cursor:"pointer",fontFamily:"inherit",
                  display:"flex",flexDirection:"column",alignItems:"center",gap:5,
                  transition:"all 0.2s",boxShadow:isActive?"0 0 0 3px "+t.accent+"44":"none",
                  position:"relative",overflow:"hidden",
                }}>
                  {/* Mini preview */}
                  <div style={{display:"flex",gap:2,marginBottom:2}}>
                    <div style={{width:12,height:12,borderRadius:3,background:t.card,border:"1px solid "+t.border}}/>
                    <div style={{width:12,height:12,borderRadius:3,background:t.accent}}/>
                    <div style={{width:12,height:12,borderRadius:3,background:t.accentDark}}/>
                  </div>
                  <span style={{fontSize:16}}>{t.nombre.split(" ")[0]}</span>
                  <span style={{fontSize:9,fontWeight:700,color:isActive?t.accent:t.textSub,textAlign:"center",lineHeight:1.2}}>{t.nombre.split(" ").slice(1).join(" ")}</span>
                  {isActive&&(
                    <div style={{position:"absolute",top:4,right:4,width:14,height:14,borderRadius:"50%",background:t.accent,display:"flex",alignItems:"center",justifyContent:"center"}}>
                      <span style={{fontSize:8,color:"#fff",fontWeight:900}}>✓</span>
                    </div>
                  )}
                </button>
              );
            })}
          </div>

        </div>
        <div style={{padding:"14px 20px",borderTop:`1px solid ${T.border}`,fontSize:11,color:T.textSub,textAlign:"center"}}>La Compra · hecho con ❤️</div>
      </div>

      {/* ── MODAL CORRECCIÓN ── */}
      {modalCorreccion&&(
        <div style={{position:"absolute",inset:0,background:"rgba(0,0,0,0.5)",zIndex:70,display:"flex",alignItems:"flex-end"}}>
          <div style={{background:T.card,borderRadius:"22px 22px 0 0",width:"100%",border:"1px solid "+T.border,padding:"20px 16px 32px",maxHeight:"85vh",overflowY:"auto"}}>
            <div style={{textAlign:"center",marginBottom:16}}>
              <div style={{fontSize:22,marginBottom:6}}>🤔</div>
              <div style={{fontSize:15,fontWeight:800,color:T.text,marginBottom:4}}>No reconocí este alimento</div>
              <div style={{fontSize:13,color:T.textSub}}>
                <span style={{fontWeight:700,color:T.accent}}>"{modalCorreccion.original}"</span> — ¿qué es?
              </div>
            </div>

            {/* Candidatos similares */}
            {modalCorreccion.candidatos.length>0&&(
              <div style={{marginBottom:12}}>
                <div style={{fontSize:11,fontWeight:700,color:T.textSub,marginBottom:8,textTransform:"uppercase",letterSpacing:0.8}}>Quizás quisiste decir...</div>
                <div style={{display:"flex",flexDirection:"column",gap:8}}>
                  {modalCorreccion.candidatos.map((cand,i)=>{
                    const catInfo=CATEGORIAS[cand.categoria]||CATEGORIAS.otros;
                    const emoji=getItemEmoji(cand.singular,catInfo.emoji);
                    return(
                      <button key={i} onClick={()=>elegirCorreccion(cand)} style={{display:"flex",alignItems:"center",gap:12,padding:"12px 16px",background:T.bg,border:"1.5px solid "+T.border,borderRadius:14,cursor:"pointer",fontFamily:"inherit",textAlign:"left",width:"100%"}}>
                        <span style={{fontSize:22,flexShrink:0}}>{emoji}</span>
                        <div style={{flex:1}}>
                          <div style={{fontSize:15,fontWeight:700,color:T.text,textTransform:"capitalize"}}>{cand.singular}</div>
                          <div style={{fontSize:11,color:T.textSub}}>{catInfo.emoji} {catInfo.label}</div>
                        </div>
                        <span style={{fontSize:10,color:T.textSub,background:T.progressBg,borderRadius:6,padding:"2px 7px",flexShrink:0}}>{cand.dist===1?"Muy similar":"Similar"}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Selector de categoría — asignar a un grupo y guardar */}
            <div style={{marginBottom:12}}>
              <div style={{fontSize:11,fontWeight:700,color:T.textSub,marginBottom:8,textTransform:"uppercase",letterSpacing:0.8}}>
                {modalCorreccion.candidatos.length>0?"O asígnalo a un grupo:":"¿A qué grupo pertenece?"}
              </div>
              <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
                {Object.entries(CATEGORIAS).filter(([k])=>k!=="otros").concat([["otros",CATEGORIAS.otros]]).map(([key,cat])=>(
                  <button key={key} onClick={()=>{
                    const palabra=modalCorreccion.original.toLowerCase().trim();
                    // Guardar en memoria permanente
                    setPalabrasMemoria(prev=>({...prev,[palabra]:{singular:palabra,categoria:key,emoji:cat.emoji}}));
                    // Añadir a la lista
                    const norm=normalizar(palabra);
                    const prod={
                      singular:norm?norm.singular:palabra,
                      plural:norm?norm.plural:palabra+"s",
                      nombre:palabra,
                      cantidad:modalCorreccion.cantidad||1,
                      unidad:modalCorreccion.unidad||"ud",
                      categoria:key,
                      corregido:true,
                      original:palabra,
                    };
                    procesarProductos([prod]);
                    const sig=(modalCorreccion.pendientes&&modalCorreccion.pendientes[0]);
                    if(sig){
                      setModalCorreccion({original:sig.original,candidatos:sig.candidatos,cantidad:sig.cantidad,unidad:sig.unidad,pendientes:modalCorreccion.pendientes.slice(1),yaAnadidos:(modalCorreccion.yaAnadidos||0)+1});
                    } else {
                      setModalCorreccion(null);
                    }
                  }} style={{display:"flex",alignItems:"center",gap:5,padding:"7px 12px",borderRadius:10,border:"1.5px solid "+T.border,background:T.bg,cursor:"pointer",fontFamily:"inherit",fontSize:12,fontWeight:600,color:T.text}}>
                    <span style={{fontSize:15}}>{cat.emoji}</span>
                    <span>{cat.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Añadir tal cual */}
            <button onClick={descartarCorreccion} style={{width:"100%",padding:"12px",borderRadius:13,border:"1px solid "+T.border,background:"transparent",color:T.textSub,fontSize:14,fontWeight:600,cursor:"pointer",fontFamily:"inherit",marginBottom:8}}>
              Añadir "{modalCorreccion.original}" tal cual sin categoría
            </button>

            {(modalCorreccion.pendientes&&modalCorreccion.pendientes.length)>0&&(
              <div style={{textAlign:"center",fontSize:11,color:T.textSub}}>
                +{modalCorreccion.pendientes.length} producto{modalCorreccion.pendientes.length!==1?"s":""} más por revisar
              </div>
            )}
          </div>
        </div>
      )}

      {/* MODALES */}
      {modalBorrar&&(
        <div style={{position:"absolute",inset:0,background:"rgba(0,0,0,0.4)",zIndex:60,display:"flex",alignItems:"center",justifyContent:"center",padding:"0 24px"}}>
          <div style={{background:T.card,borderRadius:20,padding:"28px 24px",width:"100%",border:`1px solid ${T.border}`}}>
            <div style={{fontSize:36,textAlign:"center",marginBottom:12}}>🗑️</div>
            <h3 style={{margin:"0 0 8px",fontSize:17,fontWeight:800,textAlign:"center",color:T.text}}>¿Borrar toda la lista?</h3>
            <p style={{margin:"0 0 20px",fontSize:13,color:T.textSub,textAlign:"center",lineHeight:1.5}}>No se puede deshacer.</p>
            <div style={{display:"flex",gap:10}}>
              <button onClick={()=>setModalBorrar(false)} style={{flex:1,padding:"11px",borderRadius:12,border:`1px solid ${T.border}`,background:"transparent",color:T.text,fontSize:14,fontWeight:600,cursor:"pointer",fontFamily:"inherit"}}>Cancelar</button>
              <button onClick={()=>{setModalBorrar(false);setModalConfirmarBorrar(true);}} style={{flex:1,padding:"11px",borderRadius:12,border:"none",background:"#ef4444",color:"#fff",fontSize:14,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>Borrar todo</button>
            </div>
          </div>
        </div>
      )}


      {/* HEADER */}
      <div style={{background:T.header,borderBottom:`1px solid ${T.border}`,padding:"42px 16px 12px",flexShrink:0,boxShadow:`0 1px 8px ${T.shadow}`,transition:"background 0.3s"}}>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:lista.length>0?10:0}}>
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            <button onClick={()=>setMenuOpen(o=>!o)} style={{width:36,height:36,borderRadius:10,border:`1px solid ${T.border}`,background:T.inputBg,cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:5,flexShrink:0,boxShadow:`0 1px 4px ${T.shadow}`}}>
              {[0,1,2].map(i=><div key={i} style={{width:16,height:2,background:T.textMid,borderRadius:2}}/>)}
            </button>
            <div style={{width:36,height:36,borderRadius:10,overflow:"hidden",flexShrink:0}}><img src={ICONS_BY_TEMA[tema]||ICONS_BY_TEMA["claro"]} alt="" style={{width:"100%",height:"100%",objectFit:"cover"}}/></div>
            <div>
              <div style={{display:"flex",alignItems:"center",gap:6}}>
                <h1 style={{margin:0,fontSize:17,fontWeight:800,color:T.text}}>La Compra</h1>
                {guardando&&<span style={{fontSize:12,animation:"pulse 1s infinite",color:T.accent}}>💾</span>}
              </div>
              <p style={{margin:0,fontSize:11,color:T.textSub}}>
                {lista.length===0?"Lista vacía":`${pendientes} pendiente${pendientes!==1?"s":""} · ${compradosN} ✓`}
              </p>
            </div>
          </div>
          <div style={{display:"flex",background:T.bg,borderRadius:10,padding:2,gap:1,border:`1px solid ${T.border}`}}>
            {["chat","lista"].map(v=>(
              <button key={v} onClick={()=>setVista(v)} style={{padding:"5px 10px",borderRadius:8,border:"none",cursor:"pointer",fontSize:11,fontWeight:700,background:vista===v?T.card:"transparent",color:vista===v?T.accent:T.textSub,boxShadow:vista===v?`0 1px 4px ${T.shadow}`:"none",transition:"all 0.18s",fontFamily:"inherit"}}>
                {v==="chat"?"💬 Chat":`📋${lista.length>0?` (${pendientes})`:""}`}
              </button>
            ))}
          </div>
        </div>
        {lista.length>0&&(
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            <div style={{flex:1,background:T.progressBg,borderRadius:99,height:5,overflow:"hidden"}}>
              <div style={{height:"100%",width:`${progreso}%`,background:`linear-gradient(90deg,${T.accent},${T.accentDark})`,borderRadius:99,transition:"width 0.5s ease"}}/>
            </div>
            <span style={{fontSize:10,color:T.textSub,fontWeight:700,minWidth:28,textAlign:"right"}}>{progreso}%</span>
          </div>
        )}
      </div>

      {/* CHAT */}
      {vista==="chat"&&(
        <div style={{flex:1,display:"flex",flexDirection:"column",width:"100%",minHeight:0,overflow:"hidden"}}>
          <div ref={chatRef} style={{flex:1,padding:"16px 16px 8px",display:"flex",flexDirection:"column",gap:12,overflowY:"auto",minHeight:0}}>
            {mensajes.map((m,i)=>(
              <div key={i} className="msg" style={{display:"flex",justifyContent:m.rol==="usuario"?"flex-end":"flex-start",alignItems:"flex-end",gap:8}}>
                {m.rol==="asistente"&&<div style={{width:32,height:32,borderRadius:10,overflow:"hidden",flexShrink:0}}><img src={ICONS_BY_TEMA[tema]||ICONS_BY_TEMA["claro"]} alt="" style={{width:"100%",height:"100%",objectFit:"cover"}}/></div>}
                <div style={{maxWidth:"78%",background:m.rol==="usuario"?`linear-gradient(135deg,${T.accent},${T.accentDark})`:T.card,border:m.rol==="usuario"?"none":`1px solid ${T.border}`,color:m.rol==="usuario"?"#fff":T.text,borderRadius:m.rol==="usuario"?"18px 18px 4px 18px":"18px 18px 18px 4px",padding:"11px 15px",fontSize:14,lineHeight:1.6,boxShadow:m.rol==="usuario"?`0 3px 14px ${T.accentShadow}`:`0 1px 4px ${T.shadow}`,whiteSpace:"pre-wrap"}}>
                  {m.texto}
                  {m.añadidos>0&&m.itemsData&&m.itemsData.length>0&&(
                    <div style={{marginTop:10}}>
                      {m.itemsData.map((item,ii)=>{
                        const catInfo=CATEGORIAS[item.categoria]||CATEGORIAS.otros;
                        const itemEmoji=getItemEmoji(item.singular,catInfo.emoji);
                        const stepV=["kg","g","L","ml"].includes(item.unidad)||["carnes","charcuteria","pescados","marisco","verduras","frutas","legumbres"].includes(item.categoria)?0.5:1;
                        // Live quantity from lista — falls back to snapshot if item was deleted
                        const liveItem=lista.find(li=>li.id===item.id);
                        const liveCant=liveItem?liveItem.cantidad:null;
                        return(
                          <div key={ii} style={{display:"flex",alignItems:"center",gap:8,padding:"6px 8px",background:m.rol==="usuario"?"rgba(255,255,255,0.15)":T.bg,borderRadius:10,marginBottom:4,opacity:liveCant===null?0.4:1}}>
                            <span style={{fontSize:18,flexShrink:0}}>{itemEmoji}</span>
                            <span style={{flex:1,fontSize:13,fontWeight:600,color:m.rol==="usuario"?"#fff":T.text,textTransform:"capitalize"}}>{item.singular}</span>
                            {liveCant!==null?(
                              <div style={{display:"flex",alignItems:"center",gap:4,flexShrink:0}}>
                                <button onClick={()=>cambiarCantidad(item.id,-stepV)} style={{width:22,height:22,borderRadius:6,border:"1px solid rgba(255,255,255,0.3)",background:"rgba(255,255,255,0.15)",color:m.rol==="usuario"?"#fff":T.textMid,fontSize:13,fontWeight:700,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"inherit"}}>−</button>
                                <span style={{fontSize:12,fontWeight:800,color:m.rol==="usuario"?"#fff":T.accent,minWidth:36,textAlign:"center",background:m.rol==="usuario"?"rgba(255,255,255,0.2)":T.accent+"18",borderRadius:6,padding:"1px 4px"}}>
                                  {liveCant}{item.unidad!=="ud"?" "+item.unidad:""}
                                </span>
                                <button onClick={()=>cambiarCantidad(item.id,stepV)} style={{width:22,height:22,borderRadius:6,border:"1px solid rgba(255,255,255,0.3)",background:"rgba(255,255,255,0.15)",color:m.rol==="usuario"?"#fff":T.textMid,fontSize:13,fontWeight:700,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"inherit"}}>+</button>
                              </div>
                            ):(
                              <span style={{fontSize:10,color:m.rol==="usuario"?"rgba(255,255,255,0.5)":T.textSub}}>eliminado</span>
                            )}
                            <span style={{fontSize:12}}>{catInfo.emoji}</span>
                          </div>
                        );
                      })}
                      {m.separados>0&&<div style={{fontSize:10,color:m.rol==="usuario"?"rgba(255,255,255,0.7)":T.textSub,marginTop:4}}>🔍 {m.separados} separado{m.separados!==1?"s":""} automáticamente</div>}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
          {mensajes.length<=1&&(
            <div style={{padding:"0 16px 8px",display:"flex",flexWrap:"wrap",gap:8}}>
              {SUGERENCIAS.map((s,i)=>(
                <button key={i} onClick={()=>enviar(s)} style={{background:T.chipBg,border:`1px solid ${T.border}`,borderRadius:99,padding:"8px 14px",fontSize:12.5,color:T.chipText,cursor:"pointer",fontFamily:"inherit",fontWeight:500}}>
                  {s}
                </button>
              ))}
            </div>
          )}
          {/* Hidden file inputs */}
          <input ref={cameraRef} type="file" accept="image/*" capture="environment" onChange={escanearFoto} style={{display:"none"}}/>
          <input ref={galleryRef} type="file" accept="image/*" onChange={escanearFoto} style={{display:"none"}}/>
          <input ref={fileRef} type="file" accept="image/*,application/pdf,.txt,.csv" onChange={escanearArchivo} style={{display:"none"}}/>

          {/* Plus menu overlay */}
          {plusOpen&&<div onClick={()=>setPlusOpen(false)} style={{position:"absolute",inset:0,zIndex:30}}/>}

          <div style={{position:"sticky",bottom:0,padding:"8px 16px 20px",background:`linear-gradient(to top,${T.bg} 70%,transparent)`,flexShrink:0}}>

            {/* Plus menu popup */}
            {plusOpen&&(
              <div style={{
                position:"absolute",bottom:88,left:16,
                background:T.card,borderRadius:20,padding:"8px",
                boxShadow:`0 8px 32px rgba(0,0,0,0.25)`,
                border:`1px solid ${T.border}`,
                display:"flex",flexDirection:"column",gap:2,
                zIndex:31,minWidth:200,
                animation:"fadeUp 0.18s ease",
              }}>
                {[
                  {icon:"📷",label:"Cámara",sub:"Hacer una foto",action:()=>{setPlusOpen(false);cameraRef.current&&cameraRef.current.click();}},
                  {icon:"🖼️",label:"Galería",sub:"Elegir de tus fotos",action:()=>{setPlusOpen(false);galleryRef.current&&galleryRef.current.click();}},
                  {icon:"🎤",label:"Grabar voz",sub:recording?`Grabando ${recSeconds}s — toca para parar`:"Dictar lista de voz",action:()=>{setPlusOpen(false);recording?pararGrabacion():iniciarGrabacion();}},
                  {icon:"📄",label:"Archivo",sub:"PDF, imagen o texto",action:()=>{setPlusOpen(false);fileRef.current&&fileRef.current.click();}},

                ].map(({icon,label,sub,action},i)=>(
                  <button key={i} onClick={action} style={{
                    display:"flex",alignItems:"center",gap:12,padding:"11px 14px",
                    borderRadius:14,border:"none",background:"transparent",
                    cursor:"pointer",textAlign:"left",width:"100%",fontFamily:"inherit",
                    transition:"background 0.15s",
                  }}
                  onMouseEnter={e=>e.currentTarget.style.background=T.bg}
                  onMouseLeave={e=>e.currentTarget.style.background="transparent"}
                  >
                    <div style={{
                      width:40,height:40,borderRadius:12,
                      background:`${T.accent}22`,
                      display:"flex",alignItems:"center",justifyContent:"center",
                      fontSize:20,flexShrink:0,
                    }}>{icon}</div>
                    <div>
                      <div style={{fontSize:14,fontWeight:700,color:T.text}}>{label}</div>
                      <div style={{fontSize:11,color:T.textSub,marginTop:1}}>{sub}</div>
                    </div>
                    {label==="Grabar voz"&&recording&&(
                      <div style={{marginLeft:"auto",width:8,height:8,borderRadius:99,background:"#ef4444",animation:"pulse 1s infinite",flexShrink:0}}/>
                    )}
                  </button>
                ))}
              </div>
            )}

            {/* Input row */}
            <div style={{display:"flex",gap:8,alignItems:"center"}}>
              {/* + button */}
              <button onClick={()=>setPlusOpen(o=>!o)} style={{
                width:44,height:44,borderRadius:14,flexShrink:0,
                border:`1.5px solid ${plusOpen?T.accent:T.border}`,
                background:plusOpen?`linear-gradient(135deg,${T.accent},${T.accentDark})`:T.inputBg,
                color:plusOpen?"#fff":T.accent,
                fontSize:22,fontWeight:300,cursor:"pointer",
                display:"flex",alignItems:"center",justifyContent:"center",
                boxShadow:plusOpen?`0 3px 12px ${T.accentShadow}`:"none",
                transition:"all 0.2s",
                transform:plusOpen?"rotate(45deg)":"rotate(0deg)",
              }}>+</button>

              <input
                value={input}
                onChange={e=>setInput(e.target.value)}
                onKeyDown={e=>e.key==="Enter"&&enviar()}
                placeholder={recording?"🔴 Grabando... toca el mic para parar":"leche, pan, tomates..."}
                style={{flex:1,border:`1.5px solid ${T.border}`,borderRadius:16,padding:"12px 16px",fontSize:13,fontFamily:"inherit",background:T.inputBg,color:T.text,outline:"none",transition:"border 0.18s"}}
                onFocus={e=>e.target.style.border=`1.5px solid ${T.accent}`}
                onBlur={e=>e.target.style.border=`1.5px solid ${T.border}`}
              />

              {/* Mic button */}
              <button onClick={()=>recording?pararGrabacion():iniciarGrabacion()} style={{
                width:44,height:44,borderRadius:14,border:"none",flexShrink:0,
                background:recording?"#ef4444":T.progressBg,
                color:recording?"#fff":T.textSub,
                fontSize:18,cursor:"pointer",
                boxShadow:recording?"0 3px 12px #ef444466":"none",
                transition:"all 0.18s",display:"flex",alignItems:"center",justifyContent:"center",
                animation:recording?"pulse 1s infinite":"none",
              }}>
                {recording?"⏹":"🎤"}
              </button>

              {/* Send / loading */}
              <button onClick={()=>enviar()} disabled={!input.trim()||scanLoading} style={{
                width:44,height:44,borderRadius:14,border:"none",flexShrink:0,
                background:(input.trim()&&!scanLoading)?`linear-gradient(135deg,${T.accent},${T.accentDark})`:T.progressBg,
                color:(input.trim()&&!scanLoading)?"#fff":T.textSub,
                fontSize:scanLoading?14:18,cursor:(input.trim()&&!scanLoading)?"pointer":"default",
                boxShadow:(input.trim()&&!scanLoading)?`0 3px 12px ${T.accentShadow}`:"none",
                transition:"all 0.18s",display:"flex",alignItems:"center",justifyContent:"center",
              }}>
                {scanLoading?"⏳":"↑"}
              </button>
            </div>

            {(scanLoading||recording)&&(
              <div style={{textAlign:"center",marginTop:6,fontSize:11,color:T.accent,fontWeight:600,animation:"pulse 1s infinite"}}>
                {scanLoading?"🔍 Analizando...":recording?`🔴 Grabando ${recSeconds}s — abre el menú + para parar`:""}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── MODAL MODO PLATO ── */}
      {modalPlato&&(
        <div style={{position:"absolute",inset:0,background:"rgba(0,0,0,0.5)",zIndex:60,display:"flex",alignItems:"flex-end",backdropFilter:"blur(4px)"}}>
          <div style={{
            background:T.card,borderRadius:"24px 24px 0 0",width:"100%",
            maxHeight:"85%",display:"flex",flexDirection:"column",
            border:`1px solid ${T.border}`,boxShadow:"0 -8px 40px rgba(0,0,0,0.3)",
          }}>
            {/* Header */}
            <div style={{padding:"16px 20px 12px",borderBottom:`1px solid ${T.border}`,flexShrink:0}}>
              <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:4}}>
                <div style={{display:"flex",alignItems:"center",gap:10}}>
                  <span style={{fontSize:22}}>🍽️</span>
                  <div>
                    <div style={{fontSize:16,fontWeight:800,color:T.text,textTransform:"capitalize"}}>{modalPlato.nombre}</div>
                    <div style={{fontSize:11,color:T.textSub,marginBottom:2}}>{modalPlato.ingredientes.length} ingredientes</div>
                    {/* Selector personas inline */}
                    <div style={{display:"flex",alignItems:"center",gap:6,marginTop:4}}>
                      <span style={{fontSize:11,color:T.textSub}}>👥 Personas:</span>
                      <button onClick={()=>{
                        const p=Math.max(1,(modalPlato.personas||4)-1);
                        const base=modalPlato.ingBase||modalPlato.ingredientes;
                        setModalPlato(prev=>({...prev,personas:p,
                          ingredientes:base.map(i=>({...i,cantidad:+((i.cantidad*p/4)).toFixed(2)}))
                        }));
                      }} style={{width:24,height:24,borderRadius:7,border:`1px solid ${T.border}`,background:T.bg,color:T.textMid,fontSize:14,fontWeight:700,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"inherit"}}>−</button>
                      <span style={{fontSize:15,fontWeight:800,color:T.accent,minWidth:20,textAlign:"center"}}>{modalPlato.personas||4}</span>
                      <button onClick={()=>{
                        const p=Math.min(20,(modalPlato.personas||4)+1);
                        const base=modalPlato.ingBase||modalPlato.ingredientes;
                        setModalPlato(prev=>({...prev,personas:p,
                          ingredientes:base.map(i=>({...i,cantidad:+((i.cantidad*p/4)).toFixed(2)}))
                        }));
                      }} style={{width:24,height:24,borderRadius:7,border:`1px solid ${T.border}`,background:T.bg,color:T.textMid,fontSize:14,fontWeight:700,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"inherit"}}>+</button>
                    </div>
                  </div>
                </div>
                <button onClick={()=>setModalPlato(null)} style={{background:"none",border:"none",fontSize:22,color:T.textSub,cursor:"pointer",lineHeight:1}}>×</button>
              </div>
              <div style={{fontSize:11,color:T.textSub,marginTop:6}}>Edita cantidades, elimina o añade ingredientes antes de confirmar.</div>
            </div>

            {/* Lista ingredientes editable */}
            <div style={{flex:1,overflowY:"auto",padding:"10px 16px"}}>
              {modalPlato.ingredientes.map((item,idx)=>{
                const catInfo = CATEGORIAS[item.categoria]||CATEGORIAS.otros;
                const itemEmoji = getItemEmoji(item.singular, catInfo.emoji);
                const stepVal = ["kg","g","L","ml"].includes(item.unidad)||["carnes","charcuteria","pescados","marisco","verduras","frutas","legumbres"].includes(item.categoria)?0.5:1;
                return (
                  <div key={item.id} style={{display:"flex",alignItems:"center",gap:10,padding:"9px 0",borderBottom:`1px solid ${T.border}33`}}>
                    <span style={{fontSize:18,flexShrink:0}}>{itemEmoji}</span>
                    <span style={{flex:1,fontSize:14,fontWeight:600,color:T.text,textTransform:"capitalize"}}>{item.nombre}</span>
                    <div style={{display:"flex",alignItems:"center",gap:4,flexShrink:0}}>
                      <button onClick={()=>{
                        const n=+(item.cantidad-stepVal).toFixed(2);
                        if(n<=0){setModalPlato(p=>({...p,ingredientes:p.ingredientes.filter((_,i)=>i!==idx)}));return;}
                        setModalPlato(p=>({...p,ingredientes:p.ingredientes.map((it,i)=>i===idx?{...it,cantidad:n}:it)}));
                      }} style={{width:26,height:26,borderRadius:8,border:`1px solid ${T.border}`,background:T.bg,color:T.textMid,fontSize:15,fontWeight:700,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"inherit"}}>−</button>
                      <span style={{fontSize:11,fontWeight:700,color:T.textSub,minWidth:48,textAlign:"center"}}>{item.cantidad} {item.unidad}</span>
                      <button onClick={()=>setModalPlato(p=>({...p,ingredientes:p.ingredientes.map((it,i)=>i===idx?{...it,cantidad:+(it.cantidad+stepVal).toFixed(2)}:it)}))} style={{width:26,height:26,borderRadius:8,border:`1px solid ${T.border}`,background:T.bg,color:T.textMid,fontSize:15,fontWeight:700,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"inherit"}}>+</button>
                    </div>
                    <div style={{width:24,height:24,borderRadius:6,background:catInfo.color+"22",display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,flexShrink:0}}>{catInfo.emoji}</div>
                    <button onClick={()=>setModalPlato(p=>({...p,ingredientes:p.ingredientes.filter((_,i)=>i!==idx)}))} style={{background:"none",border:"none",color:T.textSub,fontSize:18,cursor:"pointer",lineHeight:1,flexShrink:0}}>×</button>
                  </div>
                );
              })}

              {/* Añadir ingrediente manual */}
              <AddIngredientRow T={T} onAdd={(item)=>setModalPlato(p=>({...p,ingredientes:[...p.ingredientes,{...item,id:`plato-${Date.now()}`}]}))} catRef={CATEGORIAS} normalizarFn={normalizar} getEmojiF={getItemEmoji}/>
            </div>

            {/* Footer botones */}
            <div style={{padding:"12px 16px 20px",borderTop:`1px solid ${T.border}`,flexShrink:0,display:"flex",gap:10}}>
              <button onClick={()=>setModalPlato(null)} style={{flex:1,padding:"12px",borderRadius:14,border:`1px solid ${T.border}`,background:"transparent",color:T.text,fontSize:14,fontWeight:600,cursor:"pointer",fontFamily:"inherit"}}>Cancelar</button>
              <button onClick={confirmarPlato} style={{flex:2,padding:"12px",borderRadius:14,border:"none",background:`linear-gradient(135deg,${T.accent},${T.accentDark})`,color:"#fff",fontSize:14,fontWeight:800,cursor:"pointer",fontFamily:"inherit",boxShadow:`0 4px 16px ${T.accentShadow}`}}>
                ✅ Añadir {modalPlato.ingredientes.length} ingredientes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Loading plato */}
      {platoLoadingNombre&&(
        <div style={{position:"absolute",inset:0,background:"rgba(0,0,0,0.3)",zIndex:60,display:"flex",alignItems:"center",justifyContent:"center",backdropFilter:"blur(4px)"}}>
          <div style={{background:T.card,borderRadius:20,padding:"28px 32px",textAlign:"center",border:`1px solid ${T.border}`,boxShadow:"0 8px 32px rgba(0,0,0,0.2)"}}>
            <div style={{fontSize:40,marginBottom:12,animation:"pulse 1s infinite"}}>🍽️</div>
            <div style={{fontSize:15,fontWeight:700,color:T.text,marginBottom:4}}>Buscando receta...</div>
            <div style={{fontSize:12,color:T.textSub,textTransform:"capitalize"}}>{platoLoadingNombre}</div>
          </div>
        </div>
      )}

      {/* ── MODAL GESTOR ── */}
      {/* ── MODAL GESTIONAR ALIMENTOS ── */}
      {modalGestor&&(
        <div style={{position:"absolute",inset:0,zIndex:60,display:"flex",flexDirection:"column",background:T.bg}}>

          {/* Header fijo */}
          <div style={{background:T.header,borderBottom:`1px solid ${T.border}`,padding:"44px 16px 14px",flexShrink:0,display:"flex",alignItems:"center",gap:12,boxShadow:`0 1px 8px ${T.shadow}`}}>
            <button onClick={()=>{setModalGestor(false);setGestorCatAbierta(null);setGestorPlatoAbierto(null);setGestorMoverItem(null);}} style={{width:36,height:36,borderRadius:10,border:`1px solid ${T.border}`,background:T.inputBg,cursor:"pointer",fontSize:18,display:"flex",alignItems:"center",justifyContent:"center",color:T.textMid,flexShrink:0}}>←</button>
            <div>
              <div style={{fontSize:17,fontWeight:800,color:T.text}}>🗂️ Gestionar alimentos</div>
              <div style={{fontSize:11,color:T.textSub}}>Grupos · Alimentos · Platos guardados</div>
            </div>
          </div>

          {/* Contenido scroll */}
          <div style={{flex:1,overflowY:"auto",padding:"16px 16px 32px"}}>

            {/* ── GRUPOS DE ALIMENTOS ── */}
            <div style={{fontSize:11,fontWeight:800,color:T.textSub,textTransform:"uppercase",letterSpacing:1.2,marginBottom:12}}>📦 Grupos de alimentos</div>

            {Object.entries(CATEGORIAS).map(([k,c])=>{
              const itemsEnLista = lista.filter(i=>i.categoria===k);
              // All dictionary items belonging to this category
              const itemsDict = Object.values(FORMAS)
                .filter((f,idx,arr)=>f.categoria===k && arr.findIndex(x=>x.singular===f.singular)===idx)
                .sort((a,b)=>a.singular.localeCompare(b.singular));
              const isOpen = gestorCatAbierta===k;
              const busq = gestorCatAbierta===k ? gestorBusquedaCat.toLowerCase() : "";
              const itemsFiltrados = busq ? itemsDict.filter(f=>f.singular.toLowerCase().includes(busq)) : itemsDict;

              return (
                <div key={k} style={{marginBottom:8,borderRadius:16,border:`1.5px solid ${isOpen?T.accent:T.border}`,overflow:"visible",transition:"border 0.2s"}}>
                  {/* Cabecera */}
                  <button onClick={()=>{setGestorCatAbierta(isOpen?null:k);setGestorBusquedaCat("");setGestorMoverItem(null);}} style={{width:"100%",display:"flex",alignItems:"center",gap:12,padding:"13px 16px",background:isOpen?T.accent+"15":T.card,border:"none",cursor:"pointer",fontFamily:"inherit",borderRadius:isOpen?"16px 16px 0 0":16}}>
                    <div style={{width:36,height:36,borderRadius:11,background:c.color+"25",display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,flexShrink:0}}>{c.emoji}</div>
                    <div style={{flex:1,textAlign:"left"}}>
                      <div style={{fontSize:15,fontWeight:700,color:T.text}}>{c.label}</div>
                      <div style={{fontSize:11,color:T.textSub}}>{itemsDict.length} alimentos · {itemsEnLista.length} en tu lista</div>
                    </div>
                    <span style={{fontSize:13,color:T.accent,fontWeight:700}}>{isOpen?"▲":"▼"}</span>
                  </button>

                  {isOpen&&(
                    <div style={{background:T.card,borderTop:`1px solid ${T.border}`,borderRadius:"0 0 16px 16px",padding:"10px 14px 14px"}}>

                      {/* Buscador dentro del grupo */}
                      <input
                        value={gestorBusquedaCat}
                        onChange={e=>setGestorBusquedaCat(e.target.value)}
                        placeholder={`Buscar en ${c.label}...`}
                        style={{width:"100%",border:`1.5px solid ${T.border}`,borderRadius:11,padding:"8px 12px",fontSize:13,fontFamily:"inherit",background:T.inputBg,color:T.text,outline:"none",marginBottom:10,boxSizing:"border-box"}}
                      />

                      {/* POPUP MOVER (global dentro del grupo) */}
                      {gestorMoverItem&&(
                        <div style={{background:T.accent+"12",border:`1px solid ${T.accent}44`,borderRadius:14,padding:"10px 14px",marginBottom:10}}>
                          <div style={{fontSize:12,fontWeight:700,color:T.accent,marginBottom:8}}>
                            Mover <span style={{textTransform:"capitalize"}}>"{gestorMoverItem.singular}"</span> a…
                          </div>
                          <div style={{display:"flex",flexWrap:"wrap",gap:8}}>
                            {Object.entries(CATEGORIAS).filter(([kk])=>kk!==k).map(([kk,cc])=>(
                              <button key={kk} onClick={()=>{
                                // Update in list if present
                                setLista(prev=>prev.map(i=>i.singular.toLowerCase()===gestorMoverItem.singular.toLowerCase()&&i.categoria===k?{...i,categoria:kk}:i));
                                // Save to overrides memory
                                setCatOverrides(ov=>({...ov,[gestorMoverItem.singular.toLowerCase()]:kk}));
                                setGestorMoverItem(null);
                              }} style={{display:"flex",flexDirection:"column",alignItems:"center",gap:4,padding:"8px 10px",borderRadius:12,border:`1px solid ${T.border}`,background:T.bg,cursor:"pointer",fontFamily:"inherit",minWidth:56}}>
                                <span style={{fontSize:22}}>{cc.emoji}</span>
                                <span style={{fontSize:10,color:T.textSub,fontWeight:600}}>{cc.label}</span>
                              </button>
                            ))}
                          </div>
                          <button onClick={()=>setGestorMoverItem(null)} style={{marginTop:8,fontSize:11,color:T.textSub,background:"none",border:"none",cursor:"pointer",fontFamily:"inherit"}}>✕ Cancelar</button>
                        </div>
                      )}

                      {/* Alimentos del diccionario */}
                      <div style={{maxHeight:280,overflowY:"auto"}}>
                        {itemsFiltrados.map((f,i)=>{
                          const emoji=getItemEmoji(f.singular,c.emoji);
                          const inLista=lista.find(li=>li.singular.toLowerCase()===f.singular.toLowerCase());
                          const overrideCat=catOverrides[f.singular.toLowerCase()];
                          const movedTo=overrideCat&&overrideCat!==k?CATEGORIAS[overrideCat]:null;
                          return(
                            <div key={i} style={{display:"flex",alignItems:"center",gap:8,padding:"7px 4px",borderBottom:`1px solid ${T.border}18`,opacity:movedTo?0.45:1}}>
                              <span style={{fontSize:17,flexShrink:0}}>{emoji}</span>
                              <span style={{flex:1,fontSize:13,fontWeight:500,color:T.text,textTransform:"capitalize"}}>
                                {f.singular}
                                {movedTo&&<span style={{fontSize:10,color:T.textSub,marginLeft:4}}>→ {movedTo.emoji}</span>}
                              </span>
                              {inLista&&(
                                <span style={{fontSize:10,background:T.accent+"22",color:T.accent,borderRadius:6,padding:"2px 6px",fontWeight:700}}>✓ lista</span>
                              )}
                              <button
                                onClick={()=>{
                                  if(!inLista){
                                    // Add to list
                                    setLista(prev=>[...prev,{id:Date.now()+Math.random(),singular:f.singular,plural:f.plural,nombre:f.singular,cantidad:1,unidad:"ud",categoria:overrideCat||k,comprado:false}]);
                                  }
                                }}
                                style={{width:26,height:26,borderRadius:8,border:`1px solid ${T.border}`,background:inLista?T.progressBg:T.accent+"15",color:inLista?T.textSub:T.accent,fontSize:14,fontWeight:700,cursor:inLista?"default":"pointer",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}
                              >{inLista?"✓":"+"}</button>
                              <button
                                onClick={()=>setGestorMoverItem((gestorMoverItem&&gestorMoverItem.singular)===f.singular?null:{singular:f.singular,fromCat:k})}
                                style={{width:26,height:26,borderRadius:8,border:`1px solid ${(gestorMoverItem&&gestorMoverItem.singular)===f.singular?T.accent:T.border}`,background:(gestorMoverItem&&gestorMoverItem.singular)===f.singular?T.accent+"18":"transparent",color:T.accent,fontSize:12,fontWeight:700,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}
                              >↔</button>
                            </div>
                          );
                        })}
                        {itemsFiltrados.length===0&&<div style={{textAlign:"center",padding:"12px 0",color:T.textSub,fontSize:13}}>Sin resultados</div>}
                      </div>

                      {/* Añadir alimento personalizado */}
                      <div style={{display:"flex",gap:8,marginTop:12,alignItems:"center"}}>
                        <span style={{fontSize:16,flexShrink:0}}>➕</span>
                        <input
                          placeholder={`Añadir a ${c.label}...`}
                          style={{flex:1,border:`1.5px solid ${T.border}`,borderRadius:11,padding:"8px 12px",fontSize:13,fontFamily:"inherit",background:T.inputBg,color:T.text,outline:"none"}}
                          onFocus={e=>e.target.style.border=`1.5px solid ${T.accent}`}
                          onBlur={e=>e.target.style.border=`1.5px solid ${T.border}`}
                          onKeyDown={e=>{
                            if(e.key==="Enter"&&e.target.value.trim()){
                              const val=e.target.value.trim();
                              const norm=normalizar(val);
                              const singular=norm?norm.singular:val.charAt(0).toUpperCase()+val.slice(1).toLowerCase();
                              const plural=norm?norm.plural:val+"s";
                              setLista(prev=>[...prev,{id:Date.now()+Math.random(),singular,plural,nombre:singular,cantidad:1,unidad:"ud",categoria:k,comprado:false}]);
                              setCatOverrides(ov=>({...ov,[singular.toLowerCase()]:k}));
                              e.target.value="";
                            }
                          }}
                        />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}

            {/* ── PLATOS ── */}
            <div style={{fontSize:11,fontWeight:800,color:T.textSub,textTransform:"uppercase",letterSpacing:1.2,margin:"24px 0 12px"}}>🍽️ Platos y recetas</div>

            {/* Buscar / añadir plato nuevo */}
            <AddPlatoRow T={T} onBuscar={async(nombre)=>{await abrirModoPlato(nombre);setModalGestor(true);}} />

            {/* Modal confirmación borrar plato */}
            {gestorConfirmBorrarPlato&&(
              <div style={{background:T.card,border:`1.5px solid #ef4444`,borderRadius:16,padding:"16px",marginBottom:12}}>
                <div style={{fontSize:14,fontWeight:700,color:"#ef4444",marginBottom:6}}>¿Eliminar "{gestorConfirmBorrarPlato}" de la memoria?</div>
                <div style={{fontSize:12,color:T.textSub,marginBottom:12}}>Los platos de la base de datos no se pueden eliminar, solo los personalizados.</div>
                <div style={{display:"flex",gap:8}}>
                  <button onClick={()=>setGestorConfirmBorrarPlato(null)} style={{flex:1,padding:"9px",borderRadius:11,border:`1px solid ${T.border}`,background:"transparent",color:T.text,fontSize:13,fontWeight:600,cursor:"pointer",fontFamily:"inherit"}}>Cancelar</button>
                  <button onClick={()=>{setRecetasMemoria(prev=>{const n={...prev};delete n[gestorConfirmBorrarPlato];return n;});setGestorPlatoAbierto(null);setGestorConfirmBorrarPlato(null);}} style={{flex:1,padding:"9px",borderRadius:11,border:"none",background:"#ef4444",color:"#fff",fontSize:13,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>Sí, eliminar</button>
                </div>
              </div>
            )}

            {/* Combinar RECETAS_BASE + recetasMemoria (memoria tiene prioridad) */}
            {(()=>{
              const base=Object.fromEntries(Object.entries(RECETAS_BASE).map(([k,v])=>[k,v.map(i=>({nombre:i.nombre,singular:i.nombre,plural:i.nombre+"s",cantidad:i.cantidad,unidad:i.unidad,categoria:i.categoria}))]));
              const todos={...base,...recetasMemoria};
              return Object.entries(todos).map(([nombre,ingredientes])=>{
                const isOpen=gestorPlatoAbierto===nombre;
                const esPersonalizado=!!recetasMemoria[nombre]&&!RECETAS_BASE[nombre];
                return(
                  <div key={nombre} style={{marginBottom:8,borderRadius:16,border:`1.5px solid ${isOpen?T.accent:T.border}`,overflow:"visible",transition:"border 0.2s"}}>
                    {/* Cabecera plato */}
                    <button onClick={()=>setGestorPlatoAbierto(isOpen?null:nombre)} style={{width:"100%",display:"flex",alignItems:"center",gap:12,padding:"13px 16px",background:isOpen?T.accent+"15":T.card,border:"none",cursor:"pointer",fontFamily:"inherit",borderRadius:isOpen?"16px 16px 0 0":16}}>
                      <div style={{width:36,height:36,borderRadius:11,background:T.accent+"20",display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,flexShrink:0}}>🍽️</div>
                      <div style={{flex:1,textAlign:"left"}}>
                        <div style={{display:"flex",alignItems:"center",gap:6}}>
                          <span style={{fontSize:15,fontWeight:700,color:T.text,textTransform:"capitalize"}}>{nombre}</span>
                          {esPersonalizado&&<span style={{fontSize:9,background:T.accent+"22",color:T.accent,borderRadius:5,padding:"2px 5px",fontWeight:700}}>MÍO</span>}
                        </div>
                        <div style={{fontSize:11,color:T.textSub}}>{ingredientes.length} ingredientes</div>
                      </div>
                      <span style={{fontSize:13,color:T.accent,fontWeight:700}}>{isOpen?"▲":"▼"}</span>
                    </button>

                    {isOpen&&(
                      <div style={{background:T.card,borderTop:`1px solid ${T.border}`,borderRadius:"0 0 16px 16px",padding:"10px 14px 14px"}}>
                        {/* Ingredientes */}
                        {ingredientes.map((ing,ii)=>{
                          const catInfo=CATEGORIAS[ing.categoria]||CATEGORIAS.otros;
                          const emoji=getItemEmoji(ing.singular||ing.nombre,catInfo.emoji);
                          const stepV=["kg","g","L","ml"].includes(ing.unidad)?0.5:1;
                          return(
                            <div key={ii} style={{display:"flex",alignItems:"center",gap:8,padding:"8px 4px",borderBottom:`1px solid ${T.border}22`}}>
                              <span style={{fontSize:17,flexShrink:0}}>{emoji}</span>
                              <span style={{flex:1,fontSize:13,fontWeight:600,color:T.text,textTransform:"capitalize"}}>{ing.nombre}</span>
                              <div style={{display:"flex",alignItems:"center",gap:3,flexShrink:0}}>
                                <button onClick={()=>{
                                  const n=+(ing.cantidad-stepV).toFixed(2);
                                  if(n<=0){
                                    setRecetasMemoria(prev=>{
                                      const base2=Object.fromEntries(Object.entries(RECETAS_BASE).map(([k,v])=>[k,v.map(i=>({nombre:i.nombre,singular:i.nombre,plural:i.nombre+"s",cantidad:i.cantidad,unidad:i.unidad,categoria:i.categoria}))]));
                                      const current=prev[nombre]||base2[nombre]||ingredientes;
                                      return {...prev,[nombre]:current.filter((_,i)=>i!==ii)};
                                    });
                                    return;
                                  }
                                  setRecetasMemoria(prev=>{
                                    const base2=Object.fromEntries(Object.entries(RECETAS_BASE).map(([k,v])=>[k,v.map(i=>({nombre:i.nombre,singular:i.nombre,plural:i.nombre+"s",cantidad:i.cantidad,unidad:i.unidad,categoria:i.categoria}))]));
                                    const current=prev[nombre]||base2[nombre]||ingredientes;
                                    return {...prev,[nombre]:current.map((x,i)=>i===ii?{...x,cantidad:n}:x)};
                                  });
                                }} style={{width:22,height:22,borderRadius:6,border:`1px solid ${T.border}`,background:T.bg,color:T.textMid,fontSize:13,fontWeight:700,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"inherit"}}>−</button>
                                <span style={{fontSize:11,fontWeight:700,color:T.textSub,minWidth:36,textAlign:"center"}}>{ing.cantidad} {ing.unidad}</span>
                                <button onClick={()=>{
                                  setRecetasMemoria(prev=>{
                                    const base2=Object.fromEntries(Object.entries(RECETAS_BASE).map(([k,v])=>[k,v.map(i=>({nombre:i.nombre,singular:i.nombre,plural:i.nombre+"s",cantidad:i.cantidad,unidad:i.unidad,categoria:i.categoria}))]));
                                    const current=prev[nombre]||base2[nombre]||ingredientes;
                                    return {...prev,[nombre]:current.map((x,i)=>i===ii?{...x,cantidad:+(x.cantidad+stepV).toFixed(2)}:x)};
                                  });
                                }} style={{width:22,height:22,borderRadius:6,border:`1px solid ${T.border}`,background:T.bg,color:T.textMid,fontSize:13,fontWeight:700,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"inherit"}}>+</button>
                              </div>
                              <span style={{fontSize:12}}>{catInfo.emoji}</span>
                              <button onClick={()=>{
                                setRecetasMemoria(prev=>{
                                  const base2=Object.fromEntries(Object.entries(RECETAS_BASE).map(([k,v])=>[k,v.map(i=>({nombre:i.nombre,singular:i.nombre,plural:i.nombre+"s",cantidad:i.cantidad,unidad:i.unidad,categoria:i.categoria}))]));
                                  const current=prev[nombre]||base2[nombre]||ingredientes;
                                  return {...prev,[nombre]:current.filter((_,i)=>i!==ii)};
                                });
                              }} style={{background:"none",border:"none",color:T.textSub,fontSize:16,cursor:"pointer",lineHeight:1,flexShrink:0}}>×</button>
                            </div>
                          );
                        })}

                        {/* Añadir ingrediente */}
                        <div style={{display:"flex",gap:8,marginTop:10,alignItems:"center"}}>
                          <span style={{fontSize:16,flexShrink:0}}>➕</span>
                          <input
                            placeholder="Añadir ingrediente..."
                            style={{flex:1,border:`1.5px solid ${T.border}`,borderRadius:11,padding:"8px 12px",fontSize:13,fontFamily:"inherit",background:T.inputBg,color:T.text,outline:"none"}}
                            onFocus={e=>e.target.style.border=`1.5px solid ${T.accent}`}
                            onBlur={e=>e.target.style.border=`1.5px solid ${T.border}`}
                            onKeyDown={e=>{
                              if(e.key==="Enter"&&e.target.value.trim()){
                                const val=e.target.value.trim();
                                const norm=normalizar(val);
                                const singular=norm?norm.singular:val.charAt(0).toUpperCase()+val.slice(1).toLowerCase();
                                const plural=norm?norm.plural:val+"s";
                                const cat=norm?norm.categoria:"otros";
                                setRecetasMemoria(prev=>{
                                  const base2=Object.fromEntries(Object.entries(RECETAS_BASE).map(([k,v])=>[k,v.map(i=>({nombre:i.nombre,singular:i.nombre,plural:i.nombre+"s",cantidad:i.cantidad,unidad:i.unidad,categoria:i.categoria}))]));
                                  const current=prev[nombre]||base2[nombre]||ingredientes;
                                  return {...prev,[nombre]:[...current,{nombre:singular,singular,plural,cantidad:1,unidad:"ud",categoria:cat}]};
                                });
                                e.target.value="";
                              }
                            }}
                          />
                        </div>

                        {/* Botones de acción */}
                        <div style={{display:"flex",gap:8,marginTop:12}}>
                          <button onClick={()=>{
                            procesarProductos(ingredientes.map((i,idx)=>({...i,id:Date.now()+idx,comprado:false,corregido:false})));
                            setModalGestor(false);
                          }} style={{flex:1,padding:"11px",borderRadius:13,border:"none",background:`linear-gradient(135deg,${T.accent},${T.accentDark})`,color:"#fff",fontSize:13,fontWeight:700,cursor:"pointer",fontFamily:"inherit",boxShadow:`0 3px 12px ${T.accentShadow}`}}>
                            ✅ Añadir a la lista
                          </button>
                          {esPersonalizado&&(
                            <button onClick={()=>setGestorConfirmBorrarPlato(nombre)} style={{padding:"11px 14px",borderRadius:13,border:`1px solid #ef444433`,background:"#ef444410",color:"#ef4444",fontSize:13,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>
                              🗑️ Eliminar
                            </button>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              });
            })()}
          </div>
        </div>
      )}

      {/* ── MODAL MODO RECETA ── */}
      {modalReceta&&(
        <div style={{position:"absolute",inset:0,zIndex:65,display:"flex",flexDirection:"column",background:T.bg,animation:"fadeUp 0.2s ease"}}>

          {/* Header */}
          <div style={{background:T.header,borderBottom:`1px solid ${T.border}`,padding:"44px 16px 14px",flexShrink:0,display:"flex",alignItems:"center",gap:12,boxShadow:`0 1px 8px ${T.shadow}`}}>
            <button onClick={()=>setModalReceta(null)} style={{width:36,height:36,borderRadius:10,border:`1px solid ${T.border}`,background:T.inputBg,cursor:"pointer",fontSize:18,display:"flex",alignItems:"center",justifyContent:"center",color:T.textMid,flexShrink:0}}>←</button>
            <div>
              <div style={{fontSize:17,fontWeight:800,color:T.text}}>👨‍🍳 Modo receta</div>
              {modalReceta.nombre&&(
                <div style={{display:"flex",alignItems:"center",gap:8,marginTop:2}}>
                  <span style={{fontSize:11,color:T.textSub,textTransform:"capitalize"}}>{modalReceta.nombre}</span>
                  {!modalReceta.selector&&!modalReceta.loading&&(
                    <>
                      <span style={{fontSize:11,color:T.textSub}}>·</span>
                      <div style={{display:"flex",alignItems:"center",gap:4}}>
                        <button onClick={()=>{
                          const p=Math.max(1,modalReceta.personas-1);
                          setModalReceta(prev=>({...prev,personas:p,
                            ingredientes:(prev.ingBase||prev.ingredientes).map(i=>({...i,cantidad:+((i.cantidad*p/4)).toFixed(2)}))
                          }));
                        }} style={{width:20,height:20,borderRadius:6,border:`1px solid ${T.border}`,background:T.bg,color:T.textMid,fontSize:12,fontWeight:700,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"inherit"}}>−</button>
                        <span style={{fontSize:13,fontWeight:800,color:T.accent}}>👥 {modalReceta.personas}</span>
                        <button onClick={()=>{
                          const p=Math.min(20,modalReceta.personas+1);
                          setModalReceta(prev=>({...prev,personas:p,
                            ingredientes:(prev.ingBase||prev.ingredientes).map(i=>({...i,cantidad:+((i.cantidad*p/4)).toFixed(2)}))
                          }));
                        }} style={{width:20,height:20,borderRadius:6,border:`1px solid ${T.border}`,background:T.bg,color:T.textMid,fontSize:12,fontWeight:700,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"inherit"}}>+</button>
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>

          <div style={{flex:1,overflowY:"auto",padding:"16px 16px 32px"}}>

            {/* ── SELECTOR DE PLATO ── */}
            {modalReceta.selector&&(
              <SelectorReceta
                T={T}
                recetasBase={RECETAS_BASE}
                recetasMemoria={recetasMemoria}
                onSelect={(nombre,personas)=>{
                  setModalReceta({nombre,personas,ingredientes:[],pasos:[],loading:true,selector:false});
                  abrirModoReceta(nombre,personas);
                }}
              />
            )}

            {/* ── LOADING ── */}
            {!modalReceta.selector&&modalReceta.loading&&(
              <div style={{textAlign:"center",padding:"60px 20px"}}>
                <div style={{fontSize:48,marginBottom:16,animation:"pulse 1s infinite"}}>👨‍🍳</div>
                <div style={{fontSize:16,fontWeight:700,color:T.text,marginBottom:6}}>Preparando la receta...</div>
                <div style={{fontSize:12,color:T.textSub,textTransform:"capitalize"}}>{modalReceta.nombre} para {modalReceta.personas} personas</div>
              </div>
            )}

            {/* ── ERROR ── */}
            {modalReceta.error&&(
              <div style={{textAlign:"center",padding:"40px 20px"}}>
                <div style={{fontSize:36,marginBottom:12}}>😕</div>
                <div style={{fontSize:14,color:T.text}}>No pude obtener la receta. Comprueba tu conexión.</div>
                <button onClick={()=>abrirModoReceta(modalReceta.nombre,modalReceta.personas)} style={{marginTop:16,padding:"10px 20px",borderRadius:12,border:"none",background:T.accent,color:"#fff",fontSize:13,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>Reintentar</button>
              </div>
            )}

            {/* ── SIN RECETA INTERNA ── */}
            {!modalReceta.selector&&!modalReceta.loading&&modalReceta.sinReceta&&(
              <div style={{textAlign:"center",padding:"40px 20px"}}>
                <div style={{fontSize:40,marginBottom:12}}>📝</div>
                <div style={{fontSize:15,fontWeight:700,color:T.text,marginBottom:8}}>Aún no tengo pasos para este plato</div>
                <div style={{fontSize:13,color:T.textSub,marginBottom:20,lineHeight:1.6}}>Puedes añadir los pasos manualmente y quedarán guardados para siempre.</div>
                <button onClick={()=>{
                  const nuevosParos=[{num:1,titulo:"Paso 1",descripcion:"Describe aquí el paso",temp:null,utensilio:null,tiempo:null}];
                  setModalReceta(prev=>({...prev,pasos:nuevosParos,sinReceta:false}));
                }} style={{padding:"12px 24px",borderRadius:14,border:"none",background:`linear-gradient(135deg,${T.accent},${T.accentDark})`,color:"#fff",fontSize:14,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>
                  ➕ Añadir pasos manualmente
                </button>
              </div>
            )}

            {/* ── RECETA COMPLETA ── */}
            {!modalReceta.selector&&!modalReceta.loading&&!modalReceta.sinReceta&&modalReceta.pasos.length>0&&(
              <>
                {/* Ingredientes escalados */}
                <div style={{background:T.card,borderRadius:16,padding:"14px 16px",marginBottom:16,border:`1px solid ${T.border}`}}>
                  <div style={{fontSize:13,fontWeight:800,color:T.text,marginBottom:10}}>🛒 Ingredientes para {modalReceta.personas} personas</div>
                  {modalReceta.ingredientes.map((ing,i)=>{
                    const catInfo=CATEGORIAS[ing.categoria]||CATEGORIAS.otros;
                    const emoji=getItemEmoji(ing.singular||ing.nombre,catInfo.emoji);
                    return(
                      <div key={i} style={{display:"flex",alignItems:"center",gap:8,padding:"5px 0",borderBottom:i<modalReceta.ingredientes.length-1?`1px solid ${T.border}22`:"none"}}>
                        <span style={{fontSize:16}}>{emoji}</span>
                        <span style={{flex:1,fontSize:13,color:T.text,textTransform:"capitalize"}}>{ing.nombre}</span>
                        <span style={{fontSize:12,fontWeight:700,color:T.textSub}}>{ing.cantidad}{ing.unidad!=="ud"?" "+ing.unidad:""}</span>
                      </div>
                    );
                  })}
                </div>

                {/* Pasos — editables */}
                <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:10}}>
                  <span style={{fontSize:13,fontWeight:800,color:T.text}}>📋 Paso a paso</span>
                  <button onClick={()=>{
                    const nuevoPaso={num:modalReceta.pasos.length+1,titulo:"Nuevo paso",descripcion:"",temp:null,utensilio:null,tiempo:null};
                    setModalReceta(prev=>({...prev,pasos:[...prev.pasos,nuevoPaso]}));
                  }} style={{padding:"4px 10px",borderRadius:9,border:`1px solid ${T.border}`,background:T.inputBg,color:T.accent,fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>➕ Paso</button>
                </div>
                {modalReceta.pasos.map((paso,i)=>(
                  <div key={i} style={{background:T.card,borderRadius:16,padding:"14px 16px",marginBottom:10,border:`1px solid ${T.border}`}}>
                    <div style={{display:"flex",alignItems:"flex-start",gap:10}}>
                      <div style={{width:32,height:32,borderRadius:10,background:`linear-gradient(135deg,${T.accent},${T.accentDark})`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,fontWeight:800,color:"#fff",flexShrink:0}}>{paso.num}</div>
                      <div style={{flex:1}}>
                        <input
                          value={paso.titulo}
                          onChange={e=>setModalReceta(prev=>({...prev,pasos:prev.pasos.map((p,ii)=>ii===i?{...p,titulo:e.target.value}:p)}))}
                          style={{width:"100%",border:"none",borderBottom:`1px solid ${T.border}`,background:"transparent",fontSize:14,fontWeight:700,color:T.text,padding:"2px 0",marginBottom:6,fontFamily:"inherit",outline:"none",boxSizing:"border-box"}}
                        />
                        <textarea
                          value={paso.descripcion}
                          onChange={e=>setModalReceta(prev=>({...prev,pasos:prev.pasos.map((p,ii)=>ii===i?{...p,descripcion:e.target.value}:p)}))}
                          rows={3}
                          style={{width:"100%",border:`1px solid ${T.border}33`,borderRadius:8,background:T.bg,fontSize:13,color:T.textMid,padding:"6px 8px",fontFamily:"inherit",outline:"none",resize:"none",lineHeight:1.6,boxSizing:"border-box"}}
                        />
                        <div style={{display:"flex",flexWrap:"wrap",gap:6,marginTop:8}}>
                          {[["🌡️","temp","#ef4444"],["⏱️","tiempo",T.accent],["🍳","utensilio",T.textMid]].map(([ico,campo,color])=>(
                            <input key={campo} value={paso[campo]||""} onChange={e=>setModalReceta(prev=>({...prev,pasos:prev.pasos.map((p,ii)=>ii===i?{...p,[campo]:e.target.value||null}:p)}))}
                              placeholder={`${ico} ${campo==="temp"?"Temperatura":campo==="tiempo"?"Tiempo":"Utensilio"}...`}
                              style={{flex:1,minWidth:90,background:color+"15",border:"none",borderRadius:8,padding:"4px 8px",fontSize:11,fontWeight:600,color,fontFamily:"inherit",outline:"none"}}
                            />
                          ))}
                        </div>
                      </div>
                      <button onClick={()=>setModalReceta(prev=>({...prev,pasos:prev.pasos.filter((_,ii)=>ii!==i).map((p,ii)=>({...p,num:ii+1}))}))} style={{background:"none",border:"none",color:T.textSub,fontSize:18,cursor:"pointer",flexShrink:0,lineHeight:1}}>×</button>
                    </div>
                  </div>
                ))}

                {/* Consejo chef — editable */}
                <div style={{background:`linear-gradient(135deg,${T.accent}15,${T.accentDark}10)`,border:`1px solid ${T.accent}33`,borderRadius:16,padding:"14px 16px",marginTop:4}}>
                  <div style={{fontSize:12,fontWeight:800,color:T.accent,marginBottom:6}}>💡 CONSEJO DEL CHEF</div>
                  <textarea
                    value={modalReceta.consejo}
                    onChange={e=>setModalReceta(prev=>({...prev,consejo:e.target.value}))}
                    placeholder="Añade un consejo para este plato..."
                    rows={2}
                    style={{width:"100%",border:"none",background:"transparent",fontSize:13,color:T.text,fontFamily:"inherit",outline:"none",resize:"none",lineHeight:1.6,boxSizing:"border-box"}}
                  />
                </div>

                {/* Guardar cambios */}
                <button onClick={()=>{
                  const clave=modalReceta.nombre.toLowerCase().trim();
                  setRecetasPasosMemoria(prev=>({...prev,[clave]:{pasos:modalReceta.pasos,consejo:modalReceta.consejo}}));
                }} style={{width:"100%",marginTop:14,padding:"13px",borderRadius:14,border:"none",background:`linear-gradient(135deg,${T.accent},${T.accentDark})`,color:"#fff",fontSize:14,fontWeight:800,cursor:"pointer",fontFamily:"inherit",boxShadow:`0 3px 12px ${T.accentShadow}`}}>
                  💾 Guardar cambios en la receta
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* ── MODAL FAVORITOS ── */}
      {modalFavoritos&&(
        <div style={{position:"absolute",inset:0,zIndex:60,background:T.bg,display:"flex",flexDirection:"column"}}>
          <div style={{background:T.header,borderBottom:`1px solid ${T.border}`,padding:"44px 16px 14px",flexShrink:0,display:"flex",alignItems:"center",gap:12}}>
            <button onClick={()=>setModalFavoritos(false)} style={{width:36,height:36,borderRadius:10,border:`1px solid ${T.border}`,background:T.inputBg,cursor:"pointer",fontSize:18,display:"flex",alignItems:"center",justifyContent:"center",color:T.textMid,flexShrink:0}}>←</button>
            <div>
              <div style={{fontSize:17,fontWeight:800,color:T.text}}>⭐ Favoritos</div>
              <div style={{fontSize:11,color:T.textSub}}>Productos que compras habitualmente</div>
            </div>
          </div>
          <div style={{flex:1,overflowY:"auto",padding:"16px"}}>
            {Object.keys(favoritos).filter(k=>favoritos[k]).length===0?(
              <div style={{textAlign:"center",padding:"60px 20px"}}>
                <div style={{fontSize:40,marginBottom:12}}>⭐</div>
                <div style={{fontSize:15,fontWeight:700,color:T.text,marginBottom:8}}>Sin favoritos aún</div>
                <div style={{fontSize:13,color:T.textSub,lineHeight:1.6}}>Pulsa ⭐ en cualquier producto de la lista para marcarlo como favorito.</div>
              </div>
            ):(
              <>
                <div style={{fontSize:12,color:T.textSub,marginBottom:12}}>Tus favoritos se añadirán a la lista de un toque.</div>
                {Object.entries(favoritos).filter(([,v])=>v).map(([sg])=>{
                  const norm=normalizar(sg);
                  const cat=catOverrides[sg]||(norm&&norm.categoria)||"otros";
                  const catInfo=CATEGORIAS[cat]||CATEGORIAS.otros;
                  const emoji=getItemEmoji((norm&&norm.singular)||sg,catInfo.emoji);
                  return(
                    <div key={sg} style={{display:"flex",alignItems:"center",gap:10,padding:"10px 14px",background:T.card,borderRadius:14,border:`1px solid ${T.border}`,marginBottom:6}}>
                      <span style={{fontSize:18}}>{emoji}</span>
                      <span style={{flex:1,fontSize:14,fontWeight:600,color:T.text,textTransform:"capitalize"}}>{(norm&&norm.singular)||sg}</span>
                      <span style={{fontSize:12}}>{catInfo.emoji}</span>
                      <button onClick={()=>toggleFavorito(sg)} style={{background:"none",border:"none",fontSize:18,cursor:"pointer",lineHeight:1}}>⭐</button>
                    </div>
                  );
                })}
                <button onClick={()=>{cargarFavoritos();setModalFavoritos(false);}} style={{width:"100%",marginTop:16,padding:"13px",borderRadius:14,border:"none",background:`linear-gradient(135deg,${T.accent},${T.accentDark})`,color:"#fff",fontSize:14,fontWeight:800,cursor:"pointer",fontFamily:"inherit",boxShadow:`0 3px 12px ${T.accentShadow}`}}>
                  ⭐ Añadir todos a la lista
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* ── MODAL MENÚ SEMANAL ── */}
      {modalMenuSemanal&&(
        <div style={{position:"absolute",inset:0,zIndex:60,background:T.bg,display:"flex",flexDirection:"column"}}>
          <div style={{background:T.header,borderBottom:`1px solid ${T.border}`,padding:"44px 16px 14px",flexShrink:0,display:"flex",alignItems:"center",gap:12}}>
            <button onClick={()=>{setModalMenuSemanal(false);setMenuSelector(null);}} style={{width:36,height:36,borderRadius:10,border:`1px solid ${T.border}`,background:T.inputBg,cursor:"pointer",fontSize:18,display:"flex",alignItems:"center",justifyContent:"center",color:T.textMid,flexShrink:0}}>←</button>
            <div style={{flex:1}}>
              <div style={{fontSize:17,fontWeight:800,color:T.text}}>📅 Menú semanal</div>
              <div style={{fontSize:11,color:T.textSub}}>Planifica y genera tu lista de compra</div>
            </div>
            <button onClick={generarListaDesdeMenu} style={{padding:"8px 14px",borderRadius:12,border:"none",background:`linear-gradient(135deg,${T.accent},${T.accentDark})`,color:"#fff",fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>🛒 Generar lista</button>
          </div>
          <div style={{flex:1,overflowY:"auto",padding:"12px 16px 24px"}}>
            {["Lunes","Martes","Miércoles","Jueves","Viernes","Sábado","Domingo"].map(dia=>(
              <div key={dia} style={{marginBottom:12,borderRadius:14,border:`1px solid ${T.border}`,overflow:"hidden"}}>
                <div style={{background:T.card,padding:"10px 14px",display:"flex",alignItems:"center",gap:8,borderBottom:`1px solid ${T.border}`}}>
                  <span style={{fontSize:13,fontWeight:800,color:T.accent,minWidth:80}}>{dia}</span>
                </div>
                {["Comida","Cena"].map(comida=>{
                  const key=`${dia}-${comida}`;
                  // Slot structure: {platos:[], personas:4} or legacy
                  const slot=menuSemanal[key];
                  const platosElegidos=(slot&&slot.platos)||(Array.isArray(slot)?slot:slot?[slot]:[]);
                  const personasSlot=(slot&&slot.personas)||2;
                  const base=Object.fromEntries(Object.entries(RECETAS_BASE).map(([k,v])=>[k,v]));
                  const todosPlatos={...base,...recetasMemoria};
                  const isSelecting=(menuSelector&&menuSelector.dia)===dia&&(menuSelector&&menuSelector.comida)===comida;

                  const updateSlot=(newPlatos,newPersonas)=>{
                    setMenuSemanal(prev=>({
                      ...prev,
                      [key]:{platos:newPlatos,personas:newPersonas}
                    }));
                  };

                  return(
                    <div key={comida} style={{padding:"8px 14px",borderBottom:comida==="Comida"?`1px solid ${T.border}33`:"none"}}>
                      {/* Row: label + personas selector + add button */}
                      <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:platosElegidos.length>0?6:0}}>
                        <span style={{fontSize:11,fontWeight:600,color:T.textSub,minWidth:50,flexShrink:0}}>{comida}</span>
                        {/* Personas selector */}
                        <div style={{display:"flex",alignItems:"center",gap:3,background:T.bg,borderRadius:8,border:`1px solid ${T.border}`,padding:"2px 6px"}}>
                          <button onClick={()=>updateSlot(platosElegidos,Math.max(1,personasSlot-1))} style={{background:"none",border:"none",color:T.textMid,fontSize:13,fontWeight:700,cursor:"pointer",lineHeight:1,padding:0}}>−</button>
                          <span style={{fontSize:11,fontWeight:700,color:T.accent,minWidth:14,textAlign:"center"}}>👥{personasSlot}</span>
                          <button onClick={()=>updateSlot(platosElegidos,Math.min(20,personasSlot+1))} style={{background:"none",border:"none",color:T.textMid,fontSize:13,fontWeight:700,cursor:"pointer",lineHeight:1,padding:0}}>+</button>
                        </div>
                        <button onClick={()=>setMenuSelector(isSelecting?null:{dia,comida})} style={{padding:"4px 10px",borderRadius:8,border:`1px dashed ${T.accent}`,background:isSelecting?T.accent+"18":"transparent",color:T.accent,fontSize:11,fontWeight:600,cursor:"pointer",fontFamily:"inherit",marginLeft:"auto"}}>
                          {isSelecting?"✕ Cerrar":"+ Plato"}
                        </button>
                      </div>
                      {/* Dishes already chosen */}
                      {platosElegidos.length>0&&(
                        <div style={{display:"flex",flexWrap:"wrap",gap:4,marginBottom:isSelecting?6:0}}>
                          {platosElegidos.map((pl,pli)=>(
                            <div key={pli} style={{display:"flex",alignItems:"center",gap:4,background:T.accent+"15",border:`1px solid ${T.accent}33`,borderRadius:8,padding:"3px 8px"}}>
                              <span style={{fontSize:11,color:T.accent,fontWeight:600,textTransform:"capitalize"}}>🍽️ {pl}</span>
                              <button onClick={()=>updateSlot(platosElegidos.filter((_,i)=>i!==pli),personasSlot)} style={{background:"none",border:"none",color:T.accent,fontSize:13,cursor:"pointer",lineHeight:1,padding:0}}>×</button>
                            </div>
                          ))}
                        </div>
                      )}
                      {/* Dish picker */}
                      {isSelecting&&(
                        <div style={{maxHeight:140,overflowY:"auto",border:`1px solid ${T.border}`,borderRadius:10,background:T.inputBg,padding:"4px"}}>
                          <div style={{display:"flex",flexWrap:"wrap",gap:4}}>
                            {Object.keys(todosPlatos).sort().filter(pl=>!platosElegidos.includes(pl)).map(pl=>(
                              <button key={pl} onClick={()=>updateSlot([...platosElegidos,pl],personasSlot)} style={{padding:"5px 10px",borderRadius:8,border:`1px solid ${T.border}`,background:T.bg,color:T.text,fontSize:11,cursor:"pointer",fontFamily:"inherit",textTransform:"capitalize"}}>{pl}</button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
            <button onClick={()=>setMenuSemanal({})} style={{width:"100%",padding:"10px",borderRadius:12,border:`1px solid ${T.border}`,background:"transparent",color:T.textSub,fontSize:13,cursor:"pointer",fontFamily:"inherit"}}>🗑️ Limpiar menú</button>
          </div>
        </div>
      )}

      {/* ── MODAL HISTORIAL ── */}
      {modalHistorial&&(
        <div style={{position:"absolute",inset:0,zIndex:60,background:T.bg,display:"flex",flexDirection:"column"}}>
          <div style={{background:T.header,borderBottom:`1px solid ${T.border}`,padding:"44px 16px 14px",flexShrink:0,display:"flex",alignItems:"center",gap:12}}>
            <button onClick={()=>setModalHistorial(false)} style={{width:36,height:36,borderRadius:10,border:`1px solid ${T.border}`,background:T.inputBg,cursor:"pointer",fontSize:18,display:"flex",alignItems:"center",justifyContent:"center",color:T.textMid,flexShrink:0}}>←</button>
            <div>
              <div style={{fontSize:17,fontWeight:800,color:T.text}}>🕐 Historial de listas</div>
              <div style={{fontSize:11,color:T.textSub}}>Últimas {historialListas.length} compras guardadas</div>
            </div>
          </div>
          <div style={{flex:1,overflowY:"auto",padding:"16px"}}>
            {historialListas.length===0?(
              <div style={{textAlign:"center",padding:"60px 20px"}}>
                <div style={{fontSize:40,marginBottom:12}}>🕐</div>
                <div style={{fontSize:15,fontWeight:700,color:T.text,marginBottom:8}}>Sin historial aún</div>
                <div style={{fontSize:13,color:T.textSub,lineHeight:1.6}}>El historial se guarda automáticamente cuando abres esta pantalla.</div>
              </div>
            ):(
              historialListas.map((entrada,idx)=>(
                <div key={entrada.id} style={{background:T.card,borderRadius:14,border:`1px solid ${T.border}`,padding:"14px",marginBottom:10}}>
                  <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",marginBottom:8}}>
                    <div>
                      <div style={{fontSize:14,fontWeight:700,color:T.text}}>{entrada.nombre}</div>
                      <div style={{fontSize:11,color:T.textSub}}>{entrada.fecha} · {entrada.items.length} productos</div>
                    </div>
                    <button onClick={()=>{
                      procesarProductos(entrada.items.map(i=>({...i,id:Date.now()+Math.random(),comprado:false,corregido:false})));
                      setModalHistorial(false);
                      responder(`🕐 Lista recuperada — ${entrada.items.length} productos añadidos.`);
                    }} style={{padding:"6px 12px",borderRadius:10,border:"none",background:`linear-gradient(135deg,${T.accent},${T.accentDark})`,color:"#fff",fontSize:11,fontWeight:700,cursor:"pointer",fontFamily:"inherit",flexShrink:0}}>
                      Recuperar
                    </button>
                  </div>
                  <div style={{display:"flex",flexWrap:"wrap",gap:4}}>
                    {entrada.items.slice(0,8).map((item,i)=>{
                      const catInfo=CATEGORIAS[item.categoria]||CATEGORIAS.otros;
                      const emoji=getItemEmoji(item.singular,catInfo.emoji);
                      return <span key={i} style={{fontSize:11,background:T.bg,borderRadius:6,padding:"2px 7px",color:T.textMid}}>{emoji} {item.singular}</span>;
                    })}
                    {entrada.items.length>8&&<span style={{fontSize:11,color:T.textSub,padding:"2px 7px"}}>+{entrada.items.length-8} más</span>}
                  </div>
                  <button onClick={()=>setHistorialListas(prev=>prev.filter((_,i)=>i!==idx))} style={{marginTop:8,background:"none",border:"none",fontSize:11,color:T.textSub,cursor:"pointer",fontFamily:"inherit"}}>🗑️ Eliminar</button>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* ── MODAL DESPENSA ── */}
      {modalDespensa&&(
        <div style={{position:"absolute",inset:0,zIndex:60,background:T.bg,display:"flex",flexDirection:"column"}}>
          <div style={{background:T.header,borderBottom:`1px solid ${T.border}`,padding:"44px 16px 14px",flexShrink:0,display:"flex",alignItems:"center",gap:12}}>
            <button onClick={()=>setModalDespensa(false)} style={{width:36,height:36,borderRadius:10,border:`1px solid ${T.border}`,background:T.inputBg,cursor:"pointer",fontSize:18,display:"flex",alignItems:"center",justifyContent:"center",color:T.textMid,flexShrink:0}}>←</button>
            <div style={{flex:1}}>
              <div style={{fontSize:17,fontWeight:800,color:T.text}}>🏠 Mi despensa</div>
              <div style={{fontSize:11,color:T.textSub}}>Lo que ya tienes en casa</div>
            </div>
            <button onClick={()=>{
              const faltantes=lista.filter(i=>despensa[i.singular.toLowerCase()]);
              if(faltantes.length===0){responder("No hay solapamiento entre la lista y tu despensa.");return;}
              setLista(prev=>prev.filter(i=>!despensa[i.singular.toLowerCase()]));
              responder(`🏠 Quitados ${faltantes.length} producto${faltantes.length!==1?"s":""} que ya tienes en despensa.`);
              setModalDespensa(false);
            }} style={{padding:"8px 12px",borderRadius:12,border:"none",background:"#10b981",color:"#fff",fontSize:11,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>
              ✓ Quitar de lista
            </button>
          </div>
          <div style={{flex:1,overflowY:"auto",padding:"16px"}}>
            <div style={{fontSize:12,color:T.textSub,marginBottom:12,lineHeight:1.5}}>Añade aquí lo que tienes en casa. Pulsa "Quitar de lista" para eliminar automáticamente de tu lista de compra lo que ya tengas.</div>
            {/* Add to pantry */}
            <div style={{display:"flex",gap:8,marginBottom:14,alignItems:"center"}}>
              <span style={{fontSize:18}}>➕</span>
              <input placeholder="Añadir a la despensa..." style={{flex:1,border:`1.5px solid ${T.border}`,borderRadius:12,padding:"10px 14px",fontSize:13,fontFamily:"inherit",background:T.inputBg,color:T.text,outline:"none"}}
                onFocus={e=>e.target.style.border=`1.5px solid ${T.accent}`}
                onBlur={e=>e.target.style.border=`1.5px solid ${T.border}`}
                onKeyDown={e=>{
                  if(e.key==="Enter"&&e.target.value.trim()){
                    const val=e.target.value.trim().toLowerCase();
                    const norm=normalizar(val);
                    const sg=norm?norm.singular.toLowerCase():val;
                    setDespensa(prev=>({...prev,[sg]:(prev[sg]||0)+1}));
                    e.target.value="";
                  }
                }}
              />
            </div>
            {Object.keys(despensa).length===0?(
              <div style={{textAlign:"center",padding:"40px 20px",color:T.textSub,fontSize:13}}>Tu despensa está vacía. Añade productos que tengas en casa.</div>
            ):(
              ORDEN_SUPER.map(catKey=>{
                const c=CATEGORIAS[catKey];
                if(!c)return null;
                // Filter despensa items belonging to this category
                const itemsCat=Object.entries(despensa).filter(([sg])=>{
                  const norm=normalizar(sg);
                  const cat=catOverrides[sg]||(norm&&norm.categoria)||"otros";
                  return cat===catKey;
                });
                if(itemsCat.length===0)return null;
                return(
                  <div key={catKey} style={{marginBottom:16}}>
                    {/* Cabecera grupo */}
                    <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:8,padding:"0 2px"}}>
                      <div style={{width:22,height:22,borderRadius:6,background:c.color+"22",display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,flexShrink:0}}>{c.emoji}</div>
                      <span style={{fontSize:10,fontWeight:800,color:T.textSub,textTransform:"uppercase",letterSpacing:1.2,flex:1}}>{c.label}</span>
                      <div style={{height:1,background:T.border,flex:1,maxWidth:50}}/>
                    </div>
                    {/* Items */}
                    {itemsCat.sort(([a],[b])=>a.localeCompare(b)).map(([sg,cant])=>{
                      const norm=normalizar(sg);
                      const catInfo=c;
                      const emoji=getItemEmoji((norm&&norm.singular)||sg,catInfo.emoji);
                      const enLista=lista.some(i=>i.singular.toLowerCase()===sg);
                      return(
                        <div key={sg} style={{display:"flex",alignItems:"center",gap:8,padding:"9px 12px",background:T.card,borderRadius:12,border:`1px solid ${enLista?"#f59e0b44":T.border}`,marginBottom:5}}>
                          <span style={{fontSize:17,flexShrink:0}}>{emoji}</span>
                          <span style={{flex:1,fontSize:13,fontWeight:600,color:T.text,textTransform:"capitalize"}}>{sg}</span>
                          {enLista&&<span style={{fontSize:10,color:"#f59e0b",fontWeight:700,background:"#f59e0b15",borderRadius:6,padding:"2px 6px",flexShrink:0}}>En lista</span>}
                          <div style={{display:"flex",alignItems:"center",gap:3,flexShrink:0}}>
                            <button onClick={()=>setDespensa(prev=>({...prev,[sg]:Math.max(0,cant-1)}))} style={{width:24,height:24,borderRadius:7,border:`1px solid ${T.border}`,background:T.bg,color:T.textMid,fontSize:14,fontWeight:700,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"inherit"}}>−</button>
                            <span style={{fontSize:12,fontWeight:700,color:T.textSub,minWidth:20,textAlign:"center"}}>{cant}</span>
                            <button onClick={()=>setDespensa(prev=>({...prev,[sg]:cant+1}))} style={{width:24,height:24,borderRadius:7,border:`1px solid ${T.border}`,background:T.bg,color:T.textMid,fontSize:14,fontWeight:700,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"inherit"}}>+</button>
                          </div>
                          <button onClick={()=>setDespensa(prev=>{const n={...prev};delete n[sg];return n;})} style={{background:"none",border:"none",color:T.textSub,fontSize:16,cursor:"pointer",lineHeight:1,flexShrink:0}}>×</button>
                        </div>
                      );
                    })}
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* ── MODAL PRESUPUESTO ── */}
      {modalPresupuesto&&(
        <div style={{position:"absolute",inset:0,zIndex:60,background:T.bg,display:"flex",flexDirection:"column"}}>
          <div style={{background:T.header,borderBottom:`1px solid ${T.border}`,padding:"44px 16px 14px",flexShrink:0,display:"flex",alignItems:"center",gap:12}}>
            <button onClick={()=>setModalPresupuesto(false)} style={{width:36,height:36,borderRadius:10,border:`1px solid ${T.border}`,background:T.inputBg,cursor:"pointer",fontSize:18,display:"flex",alignItems:"center",justifyContent:"center",color:T.textMid,flexShrink:0}}>←</button>
            <div style={{flex:1}}>
              <div style={{fontSize:17,fontWeight:800,color:T.text}}>💰 Presupuesto</div>
              <div style={{fontSize:11,color:T.textSub}}>Precios aproximados por producto</div>
            </div>
          </div>
          <div style={{flex:1,overflowY:"auto",padding:"16px"}}>
            {/* Totals */}
            <div style={{display:"flex",gap:8,marginBottom:14}}>
              {[["Pendiente","#f59e0b",presupuestoTotal],["Comprado","#22c55e",presupuestoComprado],["Total","#6366f1",presupuestoTotal+presupuestoComprado]].map(([label,color,val])=>(
                <div key={label} style={{flex:1,background:color+"15",border:`1px solid ${color}33`,borderRadius:12,padding:"10px 8px",textAlign:"center"}}>
                  <div style={{fontSize:16,fontWeight:800,color}}>{val.toFixed(2)}€</div>
                  <div style={{fontSize:10,color:T.textSub,marginTop:2}}>{label}</div>
                </div>
              ))}
            </div>
            <div style={{fontSize:12,color:T.textSub,marginBottom:8,lineHeight:1.5}}>Los precios marcados como <span style={{color:T.textSub}}>📊 estimados</span> son medias de supermercados españoles (Mercadona, Carrefour, Lidl). Toca cualquier precio para ajustarlo a tu supermercado.</div>
            <div style={{fontSize:11,color:T.textSub,marginBottom:12,background:T.bg,borderRadius:8,padding:"6px 10px",border:`1px solid ${T.border}`}}>💡 Los cambios que hagas se guardan y tienen prioridad sobre las estimaciones.</div>
            {lista.length===0?(
              <div style={{textAlign:"center",padding:"40px",color:T.textSub,fontSize:13}}>Añade productos a la lista para asignarles precios.</div>
            ):(
              ORDEN_SUPER.map(catKey=>{
                const c=CATEGORIAS[catKey];
                if(!c)return null;
                const itemsCat=lista.filter(i=>i.categoria===catKey);
                if(itemsCat.length===0)return null;
                const totalCat=itemsCat.reduce((sum,item)=>{
                  const coste=calcularCoste(item.singular,item.cantidad,item.unidad,item.categoria);
                  return sum+(coste||0);
                },0);
                return(
                  <div key={catKey} style={{marginBottom:16}}>
                    {/* Cabecera grupo */}
                    <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:8,padding:"0 4px"}}>
                      <div style={{width:22,height:22,borderRadius:6,background:c.color+"22",display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,flexShrink:0}}>{c.emoji}</div>
                      <span style={{fontSize:10,fontWeight:800,color:T.textSub,textTransform:"uppercase",letterSpacing:1.2,flex:1}}>{c.label}</span>
                      {totalCat>0&&<span style={{fontSize:11,fontWeight:700,color:"#f59e0b"}}>~{totalCat.toFixed(2)}€</span>}
                      <div style={{height:1,background:T.border,flex:1,maxWidth:40}}/>
                    </div>
                    {/* Items del grupo */}
                    {itemsCat.map(item=>{
                      const emoji=getItemEmoji(item.singular,c.emoji);
                      const precioUsuario=precios[item.singular.toLowerCase()];
                      const precioBase=PRECIOS_BASE[item.singular.toLowerCase()];
                      const precioActivo=precioUsuario||precioBase||null;
                      const costeItem=precioActivo?calcularCoste(item.singular,item.cantidad,item.unidad,item.categoria):null;
                      const total=costeItem?costeItem.toFixed(2):null;
                      const esEstimado=!precioUsuario&&!!precioBase;
                      return(
                        <div key={item.id} style={{display:"flex",alignItems:"center",gap:10,padding:"9px 12px",background:T.card,borderRadius:12,border:`1px solid ${T.border}`,marginBottom:5,opacity:item.comprado?0.5:1}}>
                          <span style={{fontSize:15,flexShrink:0}}>{emoji}</span>
                          <div style={{flex:1,minWidth:0}}>
                            <span style={{fontSize:13,fontWeight:600,color:T.text,textTransform:"capitalize"}}>{item.singular}</span>
                            <span style={{fontSize:11,color:T.textSub,fontWeight:400}}> ×{item.cantidad}{item.unidad!=="ud"?" "+item.unidad:""}</span>
                            {esEstimado&&<div style={{fontSize:9,color:T.textSub,marginTop:1}}>📊 Estimado</div>}
                          </div>
                          <div style={{display:"flex",alignItems:"center",gap:4,flexShrink:0}}>
                            <input
                              type="number" min="0" step="0.01"
                              value={precioUsuario||precioBase||""}
                              onChange={e=>{
                                const v=parseFloat(e.target.value);
                                setPrecios(prev=>{const n={...prev};if(!isNaN(v)&&v>0)n[item.singular.toLowerCase()]=v;else delete n[item.singular.toLowerCase()];return n;});
                              }}
                              placeholder={CATS_POR_KILO.has(item.categoria)?"€/kg":"€/ud"}
                              style={{width:58,border:`1.5px solid ${esEstimado?T.border:T.accent}`,borderRadius:8,padding:"4px 6px",fontSize:12,fontFamily:"inherit",background:esEstimado?T.bg:T.inputBg,color:T.text,outline:"none",textAlign:"right"}}
                            />
                            {total&&<span style={{fontSize:11,fontWeight:700,color:"#f59e0b",minWidth:44,textAlign:"right"}}>{total}€</span>}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* ── MODAL RECORDATORIOS ── */}
      {modalRecordatorios&&(
        <div style={{position:"absolute",inset:0,zIndex:60,background:T.bg,display:"flex",flexDirection:"column"}}>
          <div style={{background:T.header,borderBottom:`1px solid ${T.border}`,padding:"44px 16px 14px",flexShrink:0,display:"flex",alignItems:"center",gap:12}}>
            <button onClick={()=>setModalRecordatorios(false)} style={{width:36,height:36,borderRadius:10,border:`1px solid ${T.border}`,background:T.inputBg,cursor:"pointer",fontSize:18,display:"flex",alignItems:"center",justifyContent:"center",color:T.textMid,flexShrink:0}}>←</button>
            <div style={{flex:1}}><div style={{fontSize:17,fontWeight:800,color:T.text}}>🔔 Recordatorios</div><div style={{fontSize:11,color:T.textSub}}>Cuándo ir a comprar</div></div>
          </div>
          <div style={{flex:1,overflowY:"auto",padding:"16px"}}>
            {/* Nuevo recordatorio */}
            <div style={{background:T.card,borderRadius:16,padding:"14px",marginBottom:16,border:`1px solid ${T.border}`}}>
              <div style={{fontSize:13,fontWeight:700,color:T.text,marginBottom:10}}>➕ Nuevo recordatorio</div>
              <input value={nuevoRec.titulo} onChange={e=>setNuevoRec(p=>({...p,titulo:e.target.value}))}
                placeholder="¿Para qué? (ej: Compra semanal)"
                style={{width:"100%",border:`1.5px solid ${T.border}`,borderRadius:10,padding:"9px 12px",fontSize:13,fontFamily:"inherit",background:T.inputBg,color:T.text,outline:"none",marginBottom:8,boxSizing:"border-box"}}
              />
              <div style={{display:"flex",gap:8,marginBottom:10}}>
                <input type="date" value={nuevoRec.fecha} onChange={e=>setNuevoRec(p=>({...p,fecha:e.target.value}))}
                  style={{flex:1,border:`1.5px solid ${T.border}`,borderRadius:10,padding:"9px 12px",fontSize:13,fontFamily:"inherit",background:T.inputBg,color:T.text,outline:"none"}}
                />
                <input type="time" value={nuevoRec.hora} onChange={e=>setNuevoRec(p=>({...p,hora:e.target.value}))}
                  style={{flex:1,border:`1.5px solid ${T.border}`,borderRadius:10,padding:"9px 12px",fontSize:13,fontFamily:"inherit",background:T.inputBg,color:T.text,outline:"none"}}
                />
              </div>
              <button onClick={()=>{
                if(!nuevoRec.titulo||!nuevoRec.fecha)return;
                setRecordatorios(prev=>[...prev,{id:Date.now(),titulo:nuevoRec.titulo,fecha:nuevoRec.fecha,hora:nuevoRec.hora,completado:false}]);
                setNuevoRec({titulo:"",fecha:"",hora:""});
              }} style={{width:"100%",padding:"10px",borderRadius:12,border:"none",background:`linear-gradient(135deg,${T.accent},${T.accentDark})`,color:"#fff",fontSize:14,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>
                🔔 Añadir recordatorio
              </button>
            </div>
            {/* Lista recordatorios */}
            {recordatorios.length===0?(
              <div style={{textAlign:"center",padding:"40px",color:T.textSub,fontSize:13}}>Sin recordatorios. Añade uno arriba.</div>
            ):(
              [...recordatorios].sort((a,b)=>a.fecha.localeCompare(b.fecha)).map(rec=>{
                const pasado=new Date(rec.fecha+(rec.hora?" "+rec.hora:""))<new Date()&&!rec.completado;
                return(
                  <div key={rec.id} style={{background:T.card,borderRadius:14,padding:"12px 14px",marginBottom:8,border:`1.5px solid ${rec.completado?"#22c55e44":pasado?"#ef444444":T.border}`,opacity:rec.completado?0.5:1}}>
                    <div style={{display:"flex",alignItems:"flex-start",gap:10}}>
                      <button onClick={()=>setRecordatorios(prev=>prev.map(r=>r.id===rec.id?{...r,completado:!r.completado}:r))}
                        style={{width:22,height:22,borderRadius:6,border:`2px solid ${rec.completado?"#22c55e":T.border}`,background:rec.completado?"#22c55e":"transparent",cursor:"pointer",flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontSize:11}}>
                        {rec.completado?"✓":""}
                      </button>
                      <div style={{flex:1}}>
                        <div style={{fontSize:14,fontWeight:700,color:rec.completado?T.textSub:T.text,textDecoration:rec.completado?"line-through":"none"}}>{rec.titulo}</div>
                        <div style={{fontSize:11,color:pasado?"#ef4444":T.textSub,marginTop:2}}>
                          📅 {new Date(rec.fecha).toLocaleDateString("es-ES",{weekday:"long",day:"numeric",month:"long"})}
                          {rec.hora&&` · ⏰ ${rec.hora}`}
                          {pasado&&" · ⚠️ Pasado"}
                        </div>
                      </div>
                      <button onClick={()=>setRecordatorios(prev=>prev.filter(r=>r.id!==rec.id))} style={{background:"none",border:"none",color:T.textSub,fontSize:16,cursor:"pointer",lineHeight:1,flexShrink:0}}>×</button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* ── MODAL ESTADÍSTICAS DE GASTO ── */}
      {modalEstadisticas&&(()=>{
        const ahora=new Date();
        // Helper: fecha local YYYY-MM-DD sin UTC shift
        const localStr=(d)=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
        // Helper: lunes de la semana de una fecha
        const lunesDeStr=(diaStr)=>{
          const d=new Date(diaStr+"T12:00:00");
          const dow=d.getDay(); // 0=Dom
          const dias=dow===0?6:dow-1;
          const l=new Date(d); l.setDate(d.getDate()-dias);
          return localStr(l);
        };
        const mesActual=ahora.getFullYear()+"-"+String(ahora.getMonth()+1).padStart(2,"0");
        const añoActual=String(ahora.getFullYear());
        const periodoDefault=vistaEstadistica==="semana"
          ? lunesDeStr(localStr(ahora))
          : vistaEstadistica==="mes" ? mesActual : añoActual;
        const periodo=periodoEstadistica||periodoDefault;

        // ── Periodos disponibles ──────────────────────────────
        const periodos=vistaEstadistica==="semana"
          ? [...new Set(historialGasto.map(e=>lunesDeStr(e.dia)))].sort().reverse().slice(0,12)
          : vistaEstadistica==="mes"
          ? [...new Set(historialGasto.map(e=>e.mes))].sort().reverse().slice(0,12)
          : [...new Set(historialGasto.map(e=>e.dia&&e.dia.substring(0,4)).filter(Boolean))].sort().reverse();

        // ── Calcular barras y datos según vista ───────────────
        let barras=[]; let etiquetas=[]; let titulo=""; let totalPeriodo=0;
        let topItemsPeriodo={}; // top del periodo completo
        let barKeys=[]; // clave de cada barra para filtrar al hacer clic

        if(vistaEstadistica==="semana"){
          const lunes=new Date(periodo+"T12:00:00");
          const diasNombres=["lun","mar","mié","jue","vie","sáb","dom"];
          for(let d=0;d<7;d++){
            const dia=new Date(lunes); dia.setDate(lunes.getDate()+d);
            const key=localStr(dia);
            barKeys.push(key);
            const entradas=historialGasto.filter(e=>e.dia===key);
            const total=entradas.reduce((s,e)=>s+e.total,0);
            barras.push(total); etiquetas.push(diasNombres[d]); totalPeriodo+=total;
            entradas.forEach(e=>e.items.forEach(i=>{topItemsPeriodo[i.nombre]=(topItemsPeriodo[i.nombre]||0)+i.precio;}));
          }
          titulo="Semana del "+new Date(periodo+"T12:00:00").toLocaleDateString("es-ES",{day:"numeric",month:"short"});

        } else if(vistaEstadistica==="mes"){
          const [año,mes]=periodo.split("-").map(Number);
          const diasEnMes=new Date(año,mes,0).getDate();
          const semanas=[]; let semActual=[];
          for(let d=1;d<=diasEnMes;d++){
            const dia=new Date(año,mes-1,d);
            semActual.push(localStr(dia));
            if(dia.getDay()===0||d===diasEnMes){semanas.push([...semActual]);semActual=[];}
          }
          barras=semanas.map(sem=>sem.reduce((s,key)=>s+historialGasto.filter(e=>e.dia===key).reduce((ss,e)=>ss+e.total,0),0));
          etiquetas=semanas.map((_,i)=>"S"+(i+1));
          barKeys=semanas.map(sem=>sem[0]);
          totalPeriodo=barras.reduce((s,v)=>s+v,0);
          historialGasto.filter(e=>e.mes===periodo).forEach(e=>e.items.forEach(i=>{topItemsPeriodo[i.nombre]=(topItemsPeriodo[i.nombre]||0)+i.precio;}));
          titulo=new Date(año,mes-1,1).toLocaleDateString("es-ES",{month:"long",year:"numeric"});

        } else {
          const año=parseInt(periodo);
          const mNombres=["Ene","Feb","Mar","Abr","May","Jun","Jul","Ago","Sep","Oct","Nov","Dic"];
          barras=mNombres.map((_,i)=>{
            const mk=año+"-"+String(i+1).padStart(2,"0");
            return historialGasto.filter(e=>e.mes===mk).reduce((s,e)=>s+e.total,0);
          });
          etiquetas=mNombres;
          barKeys=mNombres.map((_,i)=>año+"-"+String(i+1).padStart(2,"0"));
          totalPeriodo=barras.reduce((s,v)=>s+v,0);
          historialGasto.filter(e=>e.dia&&e.dia.startsWith(año+"")).forEach(e=>e.items.forEach(i=>{topItemsPeriodo[i.nombre]=(topItemsPeriodo[i.nombre]||0)+i.precio;}));
          titulo="Año "+año;
        }

        const maxBarra=Math.max(...barras,0.01);

        // ── Selección de barra ────────────────────────────────
        // barraSeleccionada: índice de la barra clickeada
        // Si null → top del periodo completo; si número → top de esa barra
        const topMostrado=(()=>{
          if(barraSeleccionada===null) return topItemsPeriodo;
          const key=barKeys[barraSeleccionada];
          const topBar={};
          if(vistaEstadistica==="semana"){
            historialGasto.filter(e=>e.dia===key).forEach(e=>e.items.forEach(i=>{topBar[i.nombre]=(topBar[i.nombre]||0)+i.precio;}));
          } else if(vistaEstadistica==="mes"){
            // key es primer día de la semana
            const idx=barKeys.indexOf(key);
            const sem=idx<barKeys.length-1
              ? historialGasto.filter(e=>e.dia>=key&&e.dia<barKeys[idx+1])
              : historialGasto.filter(e=>e.dia>=key&&e.mes===periodo);
            sem.forEach(e=>e.items.forEach(i=>{topBar[i.nombre]=(topBar[i.nombre]||0)+i.precio;}));
          } else {
            historialGasto.filter(e=>e.mes===key).forEach(e=>e.items.forEach(i=>{topBar[i.nombre]=(topBar[i.nombre]||0)+i.precio;}));
          }
          return topBar;
        })();

        const tituloSeleccion=(()=>{
          if(barraSeleccionada===null) return titulo;
          if(vistaEstadistica==="semana") return etiquetas[barraSeleccionada]+" "+new Date(barKeys[barraSeleccionada]+"T12:00:00").toLocaleDateString("es-ES",{day:"numeric",month:"short"});
          if(vistaEstadistica==="mes") return "Semana "+(barraSeleccionada+1)+" de "+titulo;
          return etiquetas[barraSeleccionada]+" "+periodo;
        })();

        const totalSeleccion=barraSeleccionada===null?totalPeriodo:barras[barraSeleccionada];

        return(
          <div style={{position:"absolute",inset:0,zIndex:60,background:T.bg,display:"flex",flexDirection:"column"}}>
            <div style={{background:T.header,borderBottom:"1px solid "+T.border,padding:"44px 16px 14px",flexShrink:0,display:"flex",alignItems:"center",gap:12}}>
              <button onClick={()=>setModalEstadisticas(false)} style={{width:36,height:36,borderRadius:10,border:"1px solid "+T.border,background:T.inputBg,cursor:"pointer",fontSize:18,display:"flex",alignItems:"center",justifyContent:"center",color:T.textMid,flexShrink:0}}>←</button>
              <div style={{flex:1}}>
                <div style={{fontSize:17,fontWeight:800,color:T.text}}>📊 Estadísticas de gasto</div>
                <div style={{fontSize:11,color:T.textSub}}>{tituloSeleccion}</div>
              </div>
            </div>

            <div style={{flex:1,overflowY:"auto",padding:"16px"}}>
              {/* Tabs */}
              <div style={{display:"flex",background:T.card,borderRadius:12,padding:3,gap:2,border:"1px solid "+T.border,marginBottom:12}}>
                {[["semana","Semana"],["mes","Mes"],["año","Año"]].map(([v,label])=>(
                  <button key={v} onClick={()=>{setVistaEstadistica(v);setPeriodoEstadistica("");setBarraSeleccionada(null);}} style={{flex:1,padding:"8px",borderRadius:9,border:"none",cursor:"pointer",fontSize:13,fontWeight:700,background:vistaEstadistica===v?T.accent:"transparent",color:vistaEstadistica===v?"#fff":T.textSub,fontFamily:"inherit"}}>
                    {label}
                  </button>
                ))}
              </div>

              {/* Selector de periodo */}
              {periodos.length>0&&(
                <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:14}}>
                  <div style={{display:"flex",gap:6,overflowX:"auto",flex:1,paddingBottom:2}}>
                    {periodos.map(p=>{
                      const label=vistaEstadistica==="semana"
                        ? new Date(p+"T12:00:00").toLocaleDateString("es-ES",{day:"numeric",month:"short"})
                        : vistaEstadistica==="mes"
                        ? new Date(p+"-01T12:00:00").toLocaleDateString("es-ES",{month:"short",year:"2-digit"})
                        : p;
                      const isSel=(periodoEstadistica||periodoDefault)===p;
                      return(
                        <button key={p} onClick={()=>{setPeriodoEstadistica(p);setBarraSeleccionada(null);}} style={{padding:"5px 12px",borderRadius:20,border:"1.5px solid "+(isSel?T.accent:T.border),background:isSel?T.accent+"18":"transparent",color:isSel?T.accent:T.textSub,fontSize:11,fontWeight:isSel?700:500,cursor:"pointer",fontFamily:"inherit",flexShrink:0,whiteSpace:"nowrap"}}>
                          {label}
                        </button>
                      );
                    })}
                  </div>
                  <button onClick={()=>{
                    const p=periodoEstadistica||periodoDefault;
                    setHistorialGasto(prev=>prev.filter(e=>{
                      if(vistaEstadistica==="semana") return lunesDeStr(e.dia)!==p;
                      if(vistaEstadistica==="mes") return e.mes!==p;
                      return !e.dia||!e.dia.startsWith(p);
                    }));
                    setPeriodoEstadistica("");
                    setBarraSeleccionada(null);
                  }} style={{width:30,height:30,borderRadius:9,border:"1px solid #ef444444",background:"#ef444410",color:"#ef4444",fontSize:14,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>🗑️</button>
                </div>
              )}

              {historialGasto.length===0?(
                <div style={{textAlign:"center",padding:"60px 20px"}}>
                  <div style={{fontSize:40,marginBottom:12}}>📊</div>
                  <div style={{fontSize:14,color:T.textSub,lineHeight:1.6}}>Aún no hay datos.</div>
                </div>
              ):(
                <>
                  {/* Total */}
                  <div style={{background:"linear-gradient(135deg,"+T.accent+"18,"+T.accentDark+"10)",border:"1px solid "+T.accent+"33",borderRadius:14,padding:"12px 16px",marginBottom:14,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                    <span style={{fontSize:13,color:T.textSub,fontWeight:600}}>Total {tituloSeleccion}</span>
                    <span style={{fontSize:20,fontWeight:800,color:T.accent}}>{totalSeleccion.toFixed(2)}€</span>
                  </div>

                  {/* Gráfica clicable */}
                  <div style={{background:T.card,borderRadius:16,padding:"16px",marginBottom:14,border:"1px solid "+T.border}}>
                    <div style={{display:"flex",alignItems:"flex-end",gap:4,height:120,marginBottom:8}}>
                      {barras.map((val,i)=>{
                        const pct=maxBarra>0?(val/maxBarra)*100:0;
                        const isSel=barraSeleccionada===i;
                        return(
                          <div key={i} onClick={()=>setBarraSeleccionada(barraSeleccionada===i?null:i)} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:3,height:"100%",justifyContent:"flex-end",cursor:"pointer"}}>
                            {val>0&&<span style={{fontSize:8,color:isSel?"#fff":T.accent,fontWeight:700,background:isSel?T.accent:"transparent",borderRadius:4,padding:"1px 3px"}}>{val.toFixed(0)}€</span>}
                            <div style={{width:"100%",height:Math.max(pct,val===0?1.5:3)+"%",background:isSel?"linear-gradient(180deg,#f59e0b,#f97316)":val===0?T.progressBg:"linear-gradient(180deg,"+T.accent+","+T.accentDark+")",borderRadius:"4px 4px 2px 2px",minHeight:val===0?2:4,boxShadow:isSel?"0 0 8px #f59e0b88":"none",transition:"all 0.2s"}}/>
                          </div>
                        );
                      })}
                    </div>
                    <div style={{display:"flex",gap:4}}>
                      {etiquetas.map((e,i)=>(
                        <div key={i} onClick={()=>setBarraSeleccionada(barraSeleccionada===i?null:i)} style={{flex:1,textAlign:"center",fontSize:9,color:barraSeleccionada===i?T.accent:T.textSub,fontWeight:barraSeleccionada===i?800:600,cursor:"pointer"}}>{e}</div>
                      ))}
                    </div>
                    {barraSeleccionada!==null&&(
                      <div style={{textAlign:"center",marginTop:6,fontSize:10,color:T.textSub}}>Toca de nuevo para deseleccionar</div>
                    )}
                  </div>

                  {/* Top 5 productos */}
                  {Object.keys(topMostrado).length>0&&(
                    <div style={{background:T.card,borderRadius:16,padding:"14px",marginBottom:14,border:"1px solid "+T.border}}>
                      <div style={{fontSize:12,fontWeight:800,color:T.textSub,marginBottom:10,textTransform:"uppercase",letterSpacing:1}}>
                        🏆 Top 5 — {tituloSeleccion}
                      </div>
                      {Object.entries(topMostrado).sort(([,a],[,b])=>b-a).slice(0,5).map(([nombre,precio])=>{
                        const pct=(precio/Math.max(...Object.values(topMostrado)))*100;
                        return(
                          <div key={nombre} style={{marginBottom:10}}>
                            <div style={{display:"flex",justifyContent:"space-between",marginBottom:3}}>
                              <span style={{fontSize:13,color:T.text,fontWeight:600}}>{getItemEmoji(nombre,"🛒")} {nombre}</span>
                              <span style={{fontSize:13,fontWeight:700,color:"#f59e0b"}}>{precio.toFixed(2)}€</span>
                            </div>
                            <div style={{background:T.progressBg,borderRadius:99,height:5,overflow:"hidden"}}>
                              <div style={{height:"100%",width:pct+"%",background:"linear-gradient(90deg,#f59e0b,#f97316)",borderRadius:99,transition:"width 0.3s"}}/>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Compras habituales */}
                  {deteccionAutomatica&&productosRecurrentes.length>0&&(
                    <div style={{background:T.accent+"12",border:"1px solid "+T.accent+"33",borderRadius:16,padding:"14px"}}>
                      <div style={{fontSize:13,fontWeight:700,color:T.accent,marginBottom:8}}>🔄 Compras habituales</div>
                      <div style={{display:"flex",flexWrap:"wrap",gap:6,marginBottom:10}}>
                        {productosRecurrentes.map(nombre=>(
                          <span key={nombre} style={{fontSize:12,background:T.card,borderRadius:8,padding:"4px 10px",color:T.text,border:"1px solid "+T.border}}>
                            {getItemEmoji(nombre,"🛒")} {nombre}
                          </span>
                        ))}
                      </div>
                      <button onClick={()=>{
                        const prods=productosRecurrentes.map(nombre=>{
                          const norm=normalizar(nombre);
                          return {singular:norm?norm.singular:nombre,plural:norm?norm.plural:nombre+"s",nombre,cantidad:1,unidad:"ud",categoria:catOverrides[nombre]||(norm&&norm.categoria)||"otros",corregido:false};
                        });
                        procesarProductos(prods);
                        setModalEstadisticas(false);
                        responder(`🔄 ${prods.length} productos recurrentes añadidos.`);
                      }} style={{width:"100%",padding:"10px",borderRadius:12,border:"none",background:`linear-gradient(135deg,${T.accent},${T.accentDark})`,color:"#fff",fontSize:13,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>
                        ➕ Añadir todos a la lista
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        );
      })()}

      {/* ── MODAL CONFIRMAR BORRAR CON ESTADÍSTICAS ── */}
      {modalConfirmarBorrar&&(
        <div style={{position:"absolute",inset:0,background:"rgba(0,0,0,0.6)",zIndex:70,display:"flex",flexDirection:"column",backdropFilter:"blur(4px)"}}>
          <div style={{background:T.card,borderRadius:"22px 22px 0 0",marginTop:"auto",maxHeight:"80%",display:"flex",flexDirection:"column",border:`1px solid ${T.border}`,boxShadow:"0 -8px 32px rgba(0,0,0,0.25)"}}>
            {/* Header */}
            <div style={{padding:"18px 20px 12px",borderBottom:`1px solid ${T.border}`,flexShrink:0}}>
              <div style={{fontSize:18,textAlign:"center",marginBottom:6}}>🛒</div>
              <div style={{fontSize:15,fontWeight:800,textAlign:"center",color:T.text,marginBottom:4}}>¿Qué has comprado?</div>
              <div style={{fontSize:12,color:T.textSub,textAlign:"center",lineHeight:1.5}}>
                Marca lo que has comprado. Solo esos productos se guardarán en las estadísticas.
              </div>
              {/* Acciones rápidas */}
              <div style={{display:"flex",gap:8,marginTop:10,justifyContent:"center"}}>
                <button onClick={()=>setItemsConfirmados(lista.map(i=>i.id))} style={{padding:"4px 12px",borderRadius:8,border:`1px solid ${T.border}`,background:"transparent",color:T.accent,fontSize:11,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>✓ Todos</button>
                <button onClick={()=>setItemsConfirmados([])} style={{padding:"4px 12px",borderRadius:8,border:`1px solid ${T.border}`,background:"transparent",color:T.textSub,fontSize:11,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>✕ Ninguno</button>
                <button onClick={()=>setItemsConfirmados(lista.filter(i=>i.comprado).map(i=>i.id))} style={{padding:"4px 12px",borderRadius:8,border:`1px solid ${T.border}`,background:"transparent",color:T.textSub,fontSize:11,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>Solo marcados</button>
              </div>
            </div>
            {/* Lista de items */}
            <div style={{flex:1,overflowY:"auto",padding:"10px 16px"}}>
              {lista.map(item=>{
                const cat=CATEGORIAS[item.categoria]||CATEGORIAS.otros;
                const emoji=getItemEmoji(item.singular,cat.emoji);
                const checked=itemsConfirmados.includes(item.id);
                return(
                  <div key={item.id} onClick={()=>setItemsConfirmados(prev=>checked?prev.filter(id=>id!==item.id):[...prev,item.id])}
                    style={{display:"flex",alignItems:"center",gap:10,padding:"9px 4px",borderBottom:`1px solid ${T.border}22`,cursor:"pointer"}}>
                    <div style={{width:22,height:22,borderRadius:6,border:`2px solid ${checked?"#22c55e":T.border}`,background:checked?"#22c55e":"transparent",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,transition:"all 0.15s"}}>
                      {checked&&<span style={{color:"#fff",fontSize:12,fontWeight:800}}>✓</span>}
                    </div>
                    <span style={{fontSize:16,flexShrink:0}}>{emoji}</span>
                    <span style={{flex:1,fontSize:13,fontWeight:600,color:checked?T.text:T.textSub,textTransform:"capitalize",textDecoration:checked?"none":"line-through"}}>{item.singular}</span>
                    <span style={{fontSize:11,color:T.textSub}}>{item.cantidad}{item.unidad!=="ud"?" "+item.unidad:""}</span>
                    <span style={{fontSize:11,color:cat.color||T.textSub}}>{cat.emoji}</span>
                  </div>
                );
              })}
            </div>
            {/* Footer */}
            <div style={{padding:"12px 16px 24px",borderTop:`1px solid ${T.border}`,flexShrink:0}}>
              <div style={{fontSize:11,color:T.textSub,textAlign:"center",marginBottom:10}}>
                {itemsConfirmados.length} de {lista.length} productos se guardarán en estadísticas
              </div>
              <div style={{display:"flex",gap:8}}>
                <button onClick={()=>{setModalConfirmarBorrar(false);setItemsConfirmados([]);}} style={{flex:1,padding:"11px",borderRadius:13,border:`1px solid ${T.border}`,background:"transparent",color:T.text,fontSize:13,fontWeight:600,cursor:"pointer",fontFamily:"inherit"}}>
                  Cancelar
                </button>
                <button onClick={()=>{
                  const compradosParaStats=lista.filter(i=>itemsConfirmados.includes(i.id));
                  if(compradosParaStats.length>0) guardarEstadisticaCompra(compradosParaStats);
                  setLista([]);
                  setModalConfirmarBorrar(false);
                  setItemsConfirmados([]);
                  responder(compradosParaStats.length>0
                    ?`✅ ${compradosParaStats.length} producto${compradosParaStats.length!==1?"s":""} guardados en estadísticas. ¡Lista borrada!`
                    :"🗑️ Lista borrada sin guardar estadísticas.");
                }} style={{flex:2,padding:"11px",borderRadius:13,border:"none",background:`linear-gradient(135deg,${T.accent},${T.accentDark})`,color:"#fff",fontSize:13,fontWeight:800,cursor:"pointer",fontFamily:"inherit",boxShadow:`0 3px 12px ${T.accentShadow}`}}>
                  💾 Guardar y borrar lista
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── MODAL MODO EVENTO ── */}
      {modalEvento&&(
        <div style={{position:"absolute",inset:0,zIndex:60,background:T.bg,display:"flex",flexDirection:"column"}}>
          <div style={{background:T.header,borderBottom:`1px solid ${T.border}`,padding:"44px 16px 14px",flexShrink:0,display:"flex",alignItems:"center",gap:12}}>
            <button onClick={()=>{if(eventoActivo)setEventoActivo(null);else setModalEvento(false);}} style={{width:36,height:36,borderRadius:10,border:`1px solid ${T.border}`,background:T.inputBg,cursor:"pointer",fontSize:18,display:"flex",alignItems:"center",justifyContent:"center",color:T.textMid,flexShrink:0}}>←</button>
            <div style={{flex:1}}>
              <div style={{fontSize:17,fontWeight:800,color:T.text}}>{eventoActivo?`${eventoActivo.emoji} ${eventoActivo.nombre}`:"🎉 Modo evento"}</div>
              <div style={{fontSize:11,color:T.textSub}}>{eventoActivo?"Edita productos y personas antes de añadir":"Plantillas para ocasiones especiales"}</div>
            </div>
          </div>

          {/* ── VISTA LISTA DE EVENTOS ── */}
          {!eventoActivo&&(
            <div style={{flex:1,overflowY:"auto",padding:"16px"}}>
              <div style={{fontSize:12,color:T.textSub,marginBottom:14,lineHeight:1.5}}>Elige un evento para editar los productos y el número de personas antes de añadirlos.</div>
              {Object.entries(EVENTOS_BASE).map(([clave,evento])=>{
                const itemsPersonalizados=eventosPersonalizados[clave];
                const itemsActuales=itemsPersonalizados||evento.items;
                const nombreCorto=clave.replace(/^[^\s]+\s/,"");
                return(
                  <div key={clave} style={{background:T.card,borderRadius:16,border:`1px solid ${T.border}`,marginBottom:10,overflow:"hidden"}}>
                    <div style={{padding:"14px 16px",display:"flex",alignItems:"center",gap:12}}>
                      <div style={{width:44,height:44,borderRadius:12,background:T.accent+"15",display:"flex",alignItems:"center",justifyContent:"center",fontSize:24,flexShrink:0}}>{evento.emoji}</div>
                      <div style={{flex:1}}>
                        <div style={{display:"flex",alignItems:"center",gap:6}}>
                          <span style={{fontSize:15,fontWeight:700,color:T.text}}>{nombreCorto}</span>
                          {itemsPersonalizados&&<span style={{fontSize:9,background:T.accent+"22",color:T.accent,borderRadius:5,padding:"2px 5px",fontWeight:700}}>EDITADO</span>}
                        </div>
                        <div style={{fontSize:11,color:T.textSub}}>{evento.descripcion} · {itemsActuales.length} productos</div>
                      </div>
                      <button onClick={()=>{
                        const items=(eventosPersonalizados[clave]||evento.items).map(it=>({...it,id:Date.now()+Math.random()}));
                        setEventoActivo({clave,nombre:nombreCorto,emoji:evento.emoji,descripcion:evento.descripcion,items,personas:2});
                        setEventoPersonasInput(2);
                      }} style={{padding:"8px 14px",borderRadius:11,border:`1px solid ${T.border}`,background:T.inputBg,color:T.accent,fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:"inherit",flexShrink:0}}>
                        ✏️ Editar
                      </button>
                    </div>
                    <div style={{padding:"0 14px 12px",display:"flex",flexWrap:"wrap",gap:4}}>
                      {itemsActuales.slice(0,6).map((it,i)=>{
                        const cat=CATEGORIAS[it.categoria]||CATEGORIAS.otros;
                        const emoji=getItemEmoji(it.nombre,cat.emoji);
                        return <span key={i} style={{fontSize:11,color:T.textMid,background:T.bg,borderRadius:6,padding:"2px 7px"}}>{emoji} {it.nombre}</span>;
                      })}
                      {itemsActuales.length>6&&<span style={{fontSize:11,color:T.textSub,padding:"2px 7px"}}>+{itemsActuales.length-6} más</span>}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* ── VISTA EDITAR EVENTO ── */}
          {eventoActivo&&(
            <div style={{flex:1,display:"flex",flexDirection:"column",minHeight:0}}>
              {/* Selector personas */}
              <div style={{padding:"12px 16px",background:T.card,borderBottom:`1px solid ${T.border}`,display:"flex",alignItems:"center",gap:12,flexShrink:0}}>
                <span style={{fontSize:13,fontWeight:700,color:T.text,flex:1}}>👥 Personas</span>
                <button onClick={()=>{const p=Math.max(1,eventoPersonasInput-1);setEventoPersonasInput(p);setEventoActivo(prev=>({...prev,personas:p}));}} style={{width:30,height:30,borderRadius:9,border:`1px solid ${T.border}`,background:T.bg,color:T.textMid,fontSize:18,fontWeight:700,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"inherit"}}>−</button>
                <span style={{fontSize:18,fontWeight:800,color:T.accent,minWidth:28,textAlign:"center"}}>{eventoPersonasInput}</span>
                <button onClick={()=>{const p=Math.min(50,eventoPersonasInput+1);setEventoPersonasInput(p);setEventoActivo(prev=>({...prev,personas:p}));}} style={{width:30,height:30,borderRadius:9,border:`1px solid ${T.border}`,background:T.bg,color:T.textMid,fontSize:18,fontWeight:700,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"inherit"}}>+</button>
                <span style={{fontSize:11,color:T.textSub}}>(base 2)</span>
              </div>

              {/* Lista editable */}
              <div style={{flex:1,overflowY:"auto",padding:"12px 16px"}}>
                {eventoActivo.items.map((item,idx)=>{
                  const cat=CATEGORIAS[item.categoria]||CATEGORIAS.otros;
                  const emoji=getItemEmoji(item.nombre,cat.emoji);
                  const cantEscalada=eventoPersonasInput===2?item.cantidad:+((item.cantidad*eventoPersonasInput/2)).toFixed(2);
                  const stepV=["kg","g","L","ml"].includes(item.unidad)?0.5:1;
                  return(
                    <div key={item.id||idx} style={{display:"flex",alignItems:"center",gap:8,padding:"8px 4px",borderBottom:`1px solid ${T.border}22`}}>
                      <span style={{fontSize:18,flexShrink:0}}>{emoji}</span>
                      <span style={{flex:1,fontSize:13,fontWeight:600,color:T.text,textTransform:"capitalize"}}>{item.nombre}</span>
                      <div style={{display:"flex",alignItems:"center",gap:3,flexShrink:0}}>
                        <button onClick={()=>{
                          const n=+(item.cantidad-stepV).toFixed(2);
                          if(n<=0){setEventoActivo(prev=>({...prev,items:prev.items.filter((_,i)=>i!==idx)}));return;}
                          setEventoActivo(prev=>({...prev,items:prev.items.map((it,i)=>i===idx?{...it,cantidad:n}:it)}));
                        }} style={{width:24,height:24,borderRadius:7,border:`1px solid ${T.border}`,background:T.bg,color:T.textMid,fontSize:13,fontWeight:700,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"inherit"}}>−</button>
                        <div style={{minWidth:52,textAlign:"center"}}>
                          <div style={{fontSize:11,fontWeight:700,color:T.accent}}>{cantEscalada}{item.unidad!=="ud"?" "+item.unidad:""}</div>
                          {eventoPersonasInput!==2&&<div style={{fontSize:9,color:T.textSub}}>base: {item.cantidad}</div>}
                        </div>
                        <button onClick={()=>setEventoActivo(prev=>({...prev,items:prev.items.map((it,i)=>i===idx?{...it,cantidad:+(it.cantidad+stepV).toFixed(2)}:it)}))} style={{width:24,height:24,borderRadius:7,border:`1px solid ${T.border}`,background:T.bg,color:T.textMid,fontSize:13,fontWeight:700,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"inherit"}}>+</button>
                      </div>
                      <span style={{fontSize:12,flexShrink:0}}>{cat.emoji}</span>
                      <button onClick={()=>setEventoActivo(prev=>({...prev,items:prev.items.filter((_,i)=>i!==idx)}))} style={{background:"none",border:"none",color:T.textSub,fontSize:16,cursor:"pointer",lineHeight:1,flexShrink:0}}>×</button>
                    </div>
                  );
                })}
                {/* Añadir producto */}
                <div style={{display:"flex",gap:8,marginTop:12,alignItems:"center"}}>
                  <span style={{fontSize:16,flexShrink:0}}>➕</span>
                  <input
                    placeholder="Añadir producto al evento..."
                    style={{flex:1,border:`1.5px solid ${T.border}`,borderRadius:11,padding:"8px 12px",fontSize:13,fontFamily:"inherit",background:T.inputBg,color:T.text,outline:"none"}}
                    onFocus={e=>e.target.style.border=`1.5px solid ${T.accent}`}
                    onBlur={e=>e.target.style.border=`1.5px solid ${T.border}`}
                    onKeyDown={e=>{
                      if(e.key==="Enter"&&e.target.value.trim()){
                        const val=e.target.value.trim();
                        const norm=normalizar(val);
                        const singular=norm?norm.singular:val.charAt(0).toUpperCase()+val.slice(1).toLowerCase();
                        const cat=norm?norm.categoria:"otros";
                        setEventoActivo(prev=>({...prev,items:[...prev.items,{id:Date.now(),nombre:singular,cantidad:1,unidad:"ud",categoria:cat}]}));
                        e.target.value="";
                      }
                    }}
                  />
                </div>
              </div>

              {/* Footer: guardar + añadir */}
              <div style={{padding:"12px 16px 20px",borderTop:`1px solid ${T.border}`,flexShrink:0,display:"flex",gap:8}}>
                <button onClick={()=>{
                  // Save personalized items (base quantities, not scaled)
                  setEventosPersonalizados(prev=>({...prev,[eventoActivo.clave]:eventoActivo.items.map(({id,...rest})=>rest)}));
                  setEventoActivo(null);
                }} style={{flex:1,padding:"11px",borderRadius:13,border:`1px solid ${T.border}`,background:"transparent",color:T.text,fontSize:13,fontWeight:600,cursor:"pointer",fontFamily:"inherit"}}>
                  💾 Guardar cambios
                </button>
                <button onClick={()=>{
                  // Add with scaling applied
                  const prods=eventoActivo.items.map((it,idx)=>{
                    const norm=normalizar(it.nombre);
                    const cantEscalada=eventoPersonasInput===2?it.cantidad:+((it.cantidad*eventoPersonasInput/2)).toFixed(2);
                    return {id:Date.now()+idx,singular:norm?norm.singular:it.nombre,plural:norm?norm.plural:it.nombre+"s",nombre:it.nombre,cantidad:cantEscalada,unidad:it.unidad,categoria:it.categoria,corregido:false};
                  });
                  procesarProductos(prods);
                  setModalEvento(false);
                  setEventoActivo(null);
                  responder(`${eventoActivo.emoji} ${eventoActivo.nombre} para ${eventoPersonasInput} personas — ${prods.length} productos añadidos.`);
                }} style={{flex:2,padding:"11px",borderRadius:13,border:"none",background:`linear-gradient(135deg,${T.accent},${T.accentDark})`,color:"#fff",fontSize:13,fontWeight:800,cursor:"pointer",fontFamily:"inherit",boxShadow:`0 3px 12px ${T.accentShadow}`}}>
                  ✅ Añadir {eventoActivo.items.length} productos
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ── MODAL MI HOGAR ── */}
      {modalHogar&&(
        <div style={{position:"absolute",inset:0,zIndex:60,background:T.bg,display:"flex",flexDirection:"column",overflow:"hidden"}}>
          <div style={{background:T.header,borderBottom:"1px solid "+T.border,padding:"44px 16px 14px",flexShrink:0,display:"flex",alignItems:"center",gap:10}}>
            <button onClick={()=>setModalHogar(false)} style={{width:36,height:36,borderRadius:10,border:"1px solid "+T.border,background:T.inputBg,cursor:"pointer",fontSize:18,display:"flex",alignItems:"center",justifyContent:"center",color:T.textMid}}>←</button>
            <div style={{flex:1}}>
              <div style={{fontSize:17,fontWeight:800,color:T.text}}>🏡 Mi Hogar</div>
              <div style={{fontSize:11,color:T.textSub}}>{hogar.personas} persona{hogar.personas!==1?"s":""} · modo {hogar.modo}</div>
            </div>
          </div>

          <div style={{flex:1,overflowY:"auto",padding:"12px 16px 24px"}}>

            {/* Configuración personas y modo */}
            <div style={{background:T.card,borderRadius:14,padding:"12px 14px",marginBottom:12,border:"1px solid "+T.border}}>
              <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:10}}>
                <span style={{fontSize:13,fontWeight:700,color:T.text,flex:1}}>👥 Personas en casa</span>
                <button onClick={()=>setHogar(h=>({...h,personas:Math.max(1,h.personas-1)}))} style={{width:28,height:28,borderRadius:8,border:"1px solid "+T.border,background:T.bg,color:T.text,fontSize:16,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>−</button>
                <span style={{fontSize:18,fontWeight:800,color:T.accent,minWidth:24,textAlign:"center"}}>{hogar.personas}</span>
                <button onClick={()=>setHogar(h=>({...h,personas:Math.min(20,h.personas+1)}))} style={{width:28,height:28,borderRadius:8,border:"1px solid "+T.border,background:T.bg,color:T.text,fontSize:16,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>+</button>
              </div>
              <div style={{display:"flex",gap:6}}>
                {["normal","vacaciones","invitados","intenso"].map(m=>(
                  <button key={m} onClick={()=>setHogar(h=>({...h,modo:m}))} style={{flex:1,padding:"5px 2px",borderRadius:9,border:"1.5px solid "+(hogar.modo===m?T.accent:T.border),background:hogar.modo===m?T.accent+"18":"transparent",color:hogar.modo===m?T.accent:T.textSub,fontSize:10,fontWeight:hogar.modo===m?800:500,cursor:"pointer",fontFamily:"inherit",textTransform:"capitalize"}}>{m}</button>
                ))}
              </div>
            </div>

            {/* Alertas */}
            {alertasHogar.filter(a=>a.urgencia!=="verde").length>0&&(
              <div style={{background:"#ef444410",border:"1px solid #ef444433",borderRadius:14,padding:"10px 14px",marginBottom:12}}>
                <div style={{fontSize:12,fontWeight:800,color:"#ef4444",marginBottom:6}}>⚠️ Necesitas reponer pronto</div>
                {alertasHogar.filter(a=>a.urgencia!=="verde").map(({producto,datos,diasRestantes,urgencia})=>{
                  const color=urgencia==="rojo"?"#ef4444":"#f97316";
                  return(
                    <div key={producto} style={{display:"flex",alignItems:"center",gap:8,marginBottom:4}}>
                      <span style={{fontSize:14}}>{datos.emoji}</span>
                      <span style={{fontSize:12,color:T.text,flex:1,textTransform:"capitalize"}}>{producto}</span>
                      <span style={{fontSize:11,fontWeight:700,color}}>{diasRestantes<=0?"Agotado":diasRestantes+"d"}</span>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Botones de acción global */}
            <div style={{display:"flex",gap:8,marginBottom:12}}>
              <button onClick={()=>{
                const todos=Object.keys(CONSUMO_BASE);
                const activados={};
                todos.forEach(p=>{activados[p]=true;});
                setHogar(h=>({...h,activados}));
              }} style={{flex:1,padding:"8px",borderRadius:10,border:"1px solid "+T.border,background:T.card,color:T.text,fontSize:12,fontWeight:600,cursor:"pointer",fontFamily:"inherit"}}>Seleccionar todos</button>
              <button onClick={()=>setHogar(h=>({...h,activados:{}}))} style={{flex:1,padding:"8px",borderRadius:10,border:"1px solid "+T.border,background:T.card,color:T.text,fontSize:12,fontWeight:600,cursor:"pointer",fontFamily:"inherit"}}>Deseleccionar todos</button>
            </div>

            {/* Lista de productos */}
            <div style={{fontSize:12,fontWeight:800,color:T.textSub,marginBottom:8,textTransform:"uppercase",letterSpacing:1}}>Productos del hogar</div>
            {[...Object.entries(CONSUMO_BASE),...Object.entries(hogar.productosExtra||{}).map(([k,v])=>[k,v])].map(([producto,datos])=>{
              const activo=hogar.activados&&hogar.activados[producto];
              const diasCustom=(hogar.diasCustom&&hogar.diasCustom[producto])||null;
              const factor=MODO_FACTOR[hogar.modo]||1;
              const diasBase=Math.round((datos.dias||7)/(hogar.personas*factor));
              const diasFinal=diasCustom||diasBase;
              const fechaCompra=hogar.ultimaCompra&&hogar.ultimaCompra[producto];
              const hoy=new Date();
              let diasRestantes=null; let pct=0;
              if(fechaCompra){
                const transcurridos=Math.floor((hoy-new Date(fechaCompra))/(1000*60*60*24));
                diasRestantes=diasFinal-transcurridos;
                pct=Math.min(100,Math.max(0,(transcurridos/diasFinal)*100));
              }
              const colorBarra=diasRestantes===null?"#94a3b8":diasRestantes<=0?"#ef4444":diasRestantes<=3?"#f97316":"#22c55e";
              return(
                <div key={producto} onClick={()=>setHogar(h=>({...h,activados:{...h.activados,[producto]:!activo}}))} style={{background:activo?T.accent+"12":T.card,borderRadius:12,padding:"10px 12px",marginBottom:8,border:"1.5px solid "+(activo?T.accent:T.border),cursor:"pointer",transition:"all 0.15s"}}>
                  <div style={{display:"flex",alignItems:"center",gap:10}}>
                    {/* Checkbox visual */}
                    <div style={{width:20,height:20,borderRadius:6,border:"2px solid "+(activo?T.accent:T.border),background:activo?T.accent:"transparent",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,transition:"all 0.15s"}}>
                      {activo&&<span style={{color:"#fff",fontSize:12,fontWeight:900,lineHeight:1}}>✓</span>}
                    </div>
                    <span style={{fontSize:18,flexShrink:0}}>{datos.emoji||"📦"}</span>
                    <div style={{flex:1,minWidth:0}}>
                      <div style={{fontSize:13,fontWeight:600,color:T.text,textTransform:"capitalize"}}>{producto}</div>
                      <div style={{fontSize:10,color:T.textSub}}>{datos.tip||datos.unidad||""}</div>
                    </div>
                    {/* Días editables */}
                    <div onClick={e=>e.stopPropagation()} style={{display:"flex",alignItems:"center",gap:4}}>
                      <button onClick={()=>setHogar(h=>({...h,diasCustom:{...(h.diasCustom||{}),[producto]:Math.max(1,(diasCustom||diasBase)-1)}}))} style={{width:22,height:22,borderRadius:6,border:"1px solid "+T.border,background:T.bg,color:T.textMid,fontSize:13,fontWeight:700,cursor:"pointer",fontFamily:"inherit",display:"flex",alignItems:"center",justifyContent:"center"}}>−</button>
                      <span style={{fontSize:12,fontWeight:700,color:T.accent,minWidth:28,textAlign:"center"}}>{diasFinal}d</span>
                      <button onClick={()=>setHogar(h=>({...h,diasCustom:{...(h.diasCustom||{}),[producto]:Math.min(365,(diasCustom||diasBase)+1)}}))} style={{width:22,height:22,borderRadius:6,border:"1px solid "+T.border,background:T.bg,color:T.textMid,fontSize:13,fontWeight:700,cursor:"pointer",fontFamily:"inherit",display:"flex",alignItems:"center",justifyContent:"center"}}>+</button>
                    </div>
                    {/* Botón comprado hoy */}
                    <button onClick={e=>{e.stopPropagation();setHogar(h=>({...h,ultimaCompra:{...h.ultimaCompra,[producto]:new Date().toISOString()}}));}} style={{padding:"4px 8px",borderRadius:8,border:"1px solid "+T.border,background:T.bg,color:T.textSub,fontSize:10,fontWeight:600,cursor:"pointer",fontFamily:"inherit",flexShrink:0}}>Hoy</button>
                  </div>
                  {fechaCompra&&(
                    <div style={{marginTop:6,background:T.progressBg,borderRadius:99,height:3,overflow:"hidden"}}>
                      <div style={{height:"100%",width:pct+"%",background:colorBarra,borderRadius:99,transition:"width 0.3s"}}/>
                    </div>
                  )}
                  {fechaCompra&&diasRestantes!==null&&(
                    <div style={{fontSize:10,color:colorBarra,fontWeight:700,marginTop:3,textAlign:"right"}}>{diasRestantes<=0?"¡Agotado!":diasRestantes===1?"Último día":diasRestantes+"d restantes"}</div>
                  )}
                </div>
              );
            })}

          </div>

          {/* Footer — añadir seleccionados */}
          {Object.values(hogar.activados||{}).some(Boolean)&&(
            <div style={{padding:"12px 16px 28px",borderTop:"1px solid "+T.border,background:T.bg,flexShrink:0}}>
              <div style={{fontSize:11,color:T.textSub,marginBottom:8,textAlign:"center"}}>
                {Object.values(hogar.activados||{}).filter(Boolean).length} producto{Object.values(hogar.activados||{}).filter(Boolean).length!==1?"s":""} seleccionado{Object.values(hogar.activados||{}).filter(Boolean).length!==1?"s":""}
              </div>
              <button onClick={()=>{
                const seleccionados=Object.entries(hogar.activados||{}).filter(([,v])=>v).map(([k])=>k);
                const todos={...CONSUMO_BASE,...(hogar.productosExtra||{})};
                const items=seleccionados.map((producto,idx)=>{
                  const datos=todos[producto]||{};
                  const norm=normalizar(producto);
                  return {id:Date.now()+idx,singular:norm?norm.singular:producto,plural:norm?norm.plural:producto+"s",nombre:producto,cantidad:datos.tipico||1,unidad:datos.unidad||"ud",categoria:datos.categoria||"otros",comprado:false};
                });
                procesarProductos(items);
                setModalHogar(false);
                responder("🏡 "+seleccionados.length+" productos del hogar añadidos a la lista.");
              }} style={{width:"100%",padding:"13px",borderRadius:13,border:"none",background:"linear-gradient(135deg,"+T.accent+","+T.accentDark+")",color:"#fff",fontSize:14,fontWeight:800,cursor:"pointer",fontFamily:"inherit"}}>
                🛒 Añadir seleccionados a la lista
              </button>
            </div>
          )}
        </div>
      )}

      {/* ── MODAL MIS PLATOS ── */}
      <BibliotecaModal
        T={T} modalBiblioteca={modalBiblioteca} setModalBiblioteca={setModalBiblioteca}
        bibliotecaPlatoActivo={bibliotecaPlatoActivo} setBibliotecaPlatoActivo={setBibliotecaPlatoActivo}
        bibliotecaBusqueda={bibliotecaBusqueda} setBibliotecaBusqueda={setBibliotecaBusqueda}
        bibliotecaCategoria={bibliotecaCategoria} setBibliotecaCategoria={setBibliotecaCategoria}
        recetasPersonalizadas={recetasPersonalizadas} setRecetasPersonalizadas={setRecetasPersonalizadas}
        procesarProductos={procesarProductos} responder={responder}
        normalizar={normalizar} getItemEmoji={getItemEmoji} CATEGORIAS={CATEGORIAS}
        RECETAS_BASE={RECETAS_BASE} recetasMemoria={recetasMemoria}
      />
            {/* LISTA */}
      {vista==="lista"&&(
        <div style={{flex:1,width:"100%",padding:"16px 16px 24px",overflowY:"auto",minHeight:0}}>
          {draggingId&&(
            <div style={{
              position:"fixed",left:dragPos.x-80,top:dragPos.y-24,
              zIndex:200,background:T.accent,color:"#fff",
              padding:"8px 14px",borderRadius:20,fontSize:13,fontWeight:700,
              pointerEvents:"none",boxShadow:"0 4px 16px rgba(0,0,0,0.3)",
              whiteSpace:"nowrap",maxWidth:160,overflow:"hidden",textOverflow:"ellipsis",
            }}>
              ✋ {dragLabel}
            </div>
          )}
          {lista.length===0?(
            <div style={{textAlign:"center",padding:"60px 20px"}}>
              <div style={{width:76,height:76,borderRadius:20,overflow:"hidden",margin:"0 auto 16px"}}><img src={ICONS_BY_TEMA[tema]||ICONS_BY_TEMA["claro"]} alt="" style={{width:"100%",height:"100%",objectFit:"cover"}}/></div>
              <p style={{color:T.textSub,fontSize:15,fontWeight:500,lineHeight:1.6}}>La lista está vacía.<br/>Ve al chat y cuéntame qué te falta.</p>
              <button onClick={()=>setVista("chat")} style={{marginTop:20,padding:"12px 28px",background:`linear-gradient(135deg,${T.accent},${T.accentDark})`,color:"#fff",border:"none",borderRadius:14,fontSize:14,cursor:"pointer",fontFamily:"inherit",fontWeight:700}}>Ir al chat 💬</button>
            </div>
          ):(
            <>
              {porCategoriaOrdenada.map(({k,c,items})=>(
                <div key={k} style={{marginBottom:20}}>
                  <div
                    ref={el=>catRefs.current[k]=el}
                    className={dragOverCat===k?"drag-over-cat":""}
                    style={{display:"flex",alignItems:"center",gap:8,marginBottom:8,borderRadius:8,padding:"4px 6px",transition:"all 0.15s",minHeight:32}}
                  >
                    <div style={{width:24,height:24,borderRadius:7,background:c.color+"22",display:"flex",alignItems:"center",justifyContent:"center",fontSize:12}}>{c.emoji}</div>
                    <span style={{fontSize:10,fontWeight:800,color:T.textSub,textTransform:"uppercase",letterSpacing:1.2}}>{c.label}</span>
                    <div style={{flex:1,height:1,background:T.border}}/>
                    {dragOverCat===k&&<span style={{fontSize:10,color:"#0ea5e9",fontWeight:700,animation:"pulse 0.6s infinite"}}>⬇ Soltar aquí</span>}
                  </div>
                  <div style={{display:"flex",flexDirection:"column",gap:5}}>
                    {items.map(item=>{
                      const nombre=item.cantidad===1?item.singular:item.plural;
                      return(
                        <div
                          key={item.id}
                          onTouchStart={(e)=>handleTouchStart(e,item)}
                          onTouchMove={handleTouchMove}
                          onTouchEnd={handleTouchEnd}
                          className={draggingId===item.id?"dragging-item":""}
                          style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:14,padding:"10px 12px",display:"flex",alignItems:"center",flexWrap:"wrap",gap:6,boxShadow:`0 1px 3px ${T.shadow}`,cursor:draggingId?"grabbing":"grab",transition:"opacity 0.15s",touchAction:draggingId?"none":"auto",userSelect:"none",
                            outline:draggingId===item.id?"2px solid "+T.accent:"none",
                          }}
                        >
                          {/* Única fila: check + emoji + nombre + −qty+ + fav + precio + × */}
                          <button onClick={()=>toggleComprado(item.id)} style={{width:22,height:22,borderRadius:6,border:`2px solid ${T.border}`,background:"transparent",cursor:"pointer",flexShrink:0}}/>
                          <span style={{fontSize:15,flexShrink:0}}>{getItemEmoji(item.singular,c.emoji)}</span>
                          <div style={{flex:1,minWidth:0}}>
                            <div style={{fontSize:13,fontWeight:600,color:T.text,textTransform:"capitalize",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{nombre}</div>
                            {notasItem[item.id]&&(
                              <div style={{fontSize:10,color:T.textSub,marginTop:1,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>📝 {notasItem[item.id]}</div>
                            )}
                          </div>
                          {/* Controles cantidad */}
                          <button onClick={()=>cambiarCantidad(item.id,-step(item.unidad,item.categoria))} style={{width:22,height:22,borderRadius:6,border:`1px solid ${T.border}`,background:T.bg,color:T.textMid,fontSize:13,fontWeight:700,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"inherit",flexShrink:0}}>−</button>
                          <span style={{fontSize:11,fontWeight:700,color:T.textSub,minWidth:30,textAlign:"center",flexShrink:0}}>{item.cantidad}{item.unidad!=="ud"?" "+item.unidad:""}</span>
                          <button onClick={()=>cambiarCantidad(item.id,step(item.unidad,item.categoria))} style={{width:22,height:22,borderRadius:6,border:`1px solid ${T.border}`,background:T.bg,color:T.textMid,fontSize:13,fontWeight:700,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"inherit",flexShrink:0}}>+</button>
                          {/* Favorito */}
                          <button onClick={()=>toggleFavorito(item.singular)} style={{background:"none",border:"none",fontSize:13,cursor:"pointer",lineHeight:1,padding:0,flexShrink:0,opacity:favoritos[item.singular.toLowerCase()]?1:0.2}}>⭐</button>
                          {/* Precio */}
                          {mostrarPrecios&&(()=>{
                            const coste=calcularCoste(item.singular,item.cantidad,item.unidad,item.categoria);
                            const isCustom=!!precios[item.singular.toLowerCase()];
                            return coste?(<span style={{fontSize:10,color:isCustom?"#f59e0b":"#94a3b8",fontWeight:700,background:"#f59e0b12",borderRadius:5,padding:"1px 5px",flexShrink:0}}>~{coste.toFixed(2)}€</span>):null;
                          })()}
                          {/* Nota */}
                          {notasItem[item.id]&&<button onClick={()=>setNotaEditando(notaEditando===item.id?null:item.id)} style={{background:"none",border:"none",fontSize:12,cursor:"pointer",lineHeight:1,padding:0,flexShrink:0}}>📝</button>}
                          {/* Borrar */}
                          <button onClick={()=>eliminar(item.id)} style={{background:"none",border:"none",color:T.border,fontSize:16,cursor:"pointer",lineHeight:1,padding:0,flexShrink:0}}>×</button>
                          {notaEditando===item.id&&(
                            <div style={{width:"100%",paddingTop:6,display:"flex",gap:6,alignItems:"center"}}>
                              <input
                                autoFocus
                                defaultValue={notasItem[item.id]||""}
                                placeholder="Añade una nota (marca, tamaño, etc.)..."
                                onBlur={e=>{
                                  const val=e.target.value.trim();
                                  setNotasItem(prev=>{const n={...prev};if(val)n[item.id]=val;else delete n[item.id];return n;});
                                  setNotaEditando(null);
                                }}
                                onKeyDown={e=>{
                                  if(e.key==="Enter"){e.target.blur();}
                                  if(e.key==="Escape"){setNotaEditando(null);}
                                }}
                                style={{flex:1,border:`1.5px solid ${T.accent}`,borderRadius:10,padding:"6px 10px",fontSize:12,fontFamily:"inherit",background:T.inputBg,color:T.text,outline:"none"}}
                              />
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
              {compradosN>0&&(
                <div style={{marginTop:4}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
                    <span style={{fontSize:10,fontWeight:800,color:T.textSub,textTransform:"uppercase",letterSpacing:1.2}}>En el carrito ({compradosN})</span>
                    <button onClick={()=>{setItemsConfirmados(lista.filter(i=>i.comprado).map(i=>i.id));setModalConfirmarBorrar(true);}} style={{background:"none",border:`1px solid ${T.border}`,borderRadius:8,padding:"4px 10px",fontSize:11,color:T.textSub,cursor:"pointer",fontFamily:"inherit",fontWeight:600}}>Vaciar ✓</button>
                  </div>
                  {lista.filter(i=>i.comprado).map(item=>{
                    const cat=CATEGORIAS[item.categoria]||CATEGORIAS.otros;
                    const nombre=item.cantidad===1?item.singular:item.plural;
                    return(
                      <div key={item.id} style={{background:T.compradoBg,border:`1px solid ${T.border}`,borderRadius:12,padding:"9px 12px",display:"flex",alignItems:"center",gap:10,marginBottom:4,opacity:0.5}}>
                        <button onClick={()=>toggleComprado(item.id)} style={{width:22,height:22,borderRadius:6,border:"none",background:T.accent,cursor:"pointer",flexShrink:0,color:"#fff",fontSize:11,display:"flex",alignItems:"center",justifyContent:"center"}}>✓</button>
                        <span style={{flex:1,fontSize:13,color:T.textSub,textDecoration:"line-through",fontWeight:500,textTransform:"capitalize"}}>{nombre}</span>
                        <span style={{fontSize:11,color:T.textSub}}>{item.cantidad} {item.unidad}</span>
                        <span style={{fontSize:13}}>{getItemEmoji(item.singular,cat.emoji)}</span>
                        <button onClick={()=>eliminar(item.id)} style={{background:"none",border:"none",color:T.border,fontSize:18,cursor:"pointer",lineHeight:1}}>×</button>
                      </div>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </div>
      )}
        </div>
        </div>
      </div>
    </div>
  );
}


ReactDOM.createRoot(document.getElementById("root")).render(React.createElement(App));
